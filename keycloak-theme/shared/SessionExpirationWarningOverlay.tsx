/* eslint-disable */

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { AutoLogoutState } from "oidc-spa/client";
import { Button, Modal, ModalVariant, Text, TextContent } from "./@patternfly/react-core";
import { useEnvironment } from "./keycloak-ui-shared";
import { getSessionExpirationWarningTranslations } from "./sessionExpirationWarningTranslations";

export function SessionExpirationWarningOverlay(props: {
    warnUserSecondsBeforeAutoLogout: number;
    /**
     * Where to redirect the user after they've been automatically logged out.
     * It is called at the time of the logout, `window.location.href` is the page the user was on.
     */
    autoLogout_returnToUrl: () => string;
}) {
    const { warnUserSecondsBeforeAutoLogout, autoLogout_returnToUrl } = props;

    const { keycloak } = useEnvironment();

    const { oidc } = keycloak;

    if (!oidc.isUserLoggedIn) {
        // We know the user is logged in because of keycloak.init({ onLoad: "login-required" })
        throw new Error("assertion error");
    }

    const [autoLogoutState, setAutoLogoutState] = useState<AutoLogoutState>({
        shouldDisplayWarning: false
    });

    useEffect(() => {
        oidc.setAutoLogoutParams({
            warnUserSecondsBeforeAutoLogout,
            returnToUrl: autoLogout_returnToUrl
        });
    }, [oidc, warnUserSecondsBeforeAutoLogout, autoLogout_returnToUrl]);

    useEffect(() => {
        const { unsubscribeFromAutoLogoutState } = oidc.subscribeToAutoLogoutState(setAutoLogoutState);

        return unsubscribeFromAutoLogoutState;
    }, [oidc]);

    const { t, i18n } = useTranslation();

    const { translations, formatSeconds } = useMemo(
        () => getSessionExpirationWarningTranslations({ language: i18n.language }),
        [i18n.language]
    );

    const { shouldDisplayWarning } = autoLogoutState;

    const timeLeft = !autoLogoutState.shouldDisplayWarning
        ? undefined
        : t("sessionExpirationWarningTimeLeft", {
              defaultValue: translations.timeLeft,
              duration: formatSeconds(autoLogoutState.secondsLeftBeforeAutoLogout)
          });

    useEffect(() => {
        if (!shouldDisplayWarning) {
            return;
        }

        const actualTitle = document.title;

        return () => {
            document.title = actualTitle;
        };
    }, [shouldDisplayWarning]);

    useEffect(() => {
        if (timeLeft === undefined) {
            return;
        }

        // So that the countdown is visible even if the user is on another tab.
        document.title = timeLeft;
    }, [timeLeft]);

    if (!autoLogoutState.shouldDisplayWarning) {
        return null;
    }

    const { resetAutoLogoutCountdown } = autoLogoutState;

    return (
        <Modal
            isOpen
            variant={ModalVariant.small}
            title={t("sessionExpirationWarningTitle", { defaultValue: translations.title })}
            titleIconVariant="warning"
            showClose={false}
            onClose={resetAutoLogoutCountdown}
            actions={[
                <Button key="stay-signed-in" variant="primary" onClick={resetAutoLogoutCountdown}>
                    {t("sessionExpirationWarningStaySignedIn", {
                        defaultValue: translations.staySignedIn
                    })}
                </Button>
            ]}
        >
            <TextContent>
                <Text dir="auto">
                    {t("sessionExpirationWarningMessage", { defaultValue: translations.message })}
                </Text>
                <Text dir="auto">
                    <strong>{timeLeft}</strong>
                </Text>
            </TextContent>
        </Modal>
    );
}
