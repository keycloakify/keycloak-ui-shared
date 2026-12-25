/* eslint-disable */

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { AutoLogoutState } from "oidc-spa/client";
import { Modal, ModalVariant, Text, TextContent } from "../@patternfly/react-core";
import { useEnvironment } from "../keycloak-ui-shared";
import { getTranslations } from "./locales";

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
        () => getTranslations({ language: i18n.language }),
        [i18n.language]
    );

    const { shouldDisplayWarning } = autoLogoutState;

    const title = t("sessionExpirationWarningTitle", { defaultValue: translations.title });

    const duration = !autoLogoutState.shouldDisplayWarning
        ? undefined
        : formatSeconds(autoLogoutState.secondsLeftBeforeAutoLogout);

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
        if (duration === undefined) {
            return;
        }

        // So that the countdown is visible even if the user is on another tab.
        // The number comes first because browsers truncate the end of the titles.
        document.title = `${duration} - ${title}`;
    }, [duration, title]);

    if (!shouldDisplayWarning) {
        return null;
    }

    // NOTE: No button, any user activity resets the countdown and closes the modal.
    return (
        <Modal
            isOpen
            variant={ModalVariant.small}
            title={title}
            titleIconVariant="warning"
            showClose={false}
            // The focus trap of the modal throws if there is nothing to focus.
            tabIndex={0}
            style={{ outline: "none" }}
        >
            <TextContent>
                <Text dir="auto">
                    {t("sessionExpirationWarningMessage", { defaultValue: translations.message })}
                </Text>
                <Text dir="auto">
                    <strong>
                        {t("sessionExpirationWarningTimeLeft", {
                            defaultValue: translations.timeLeft,
                            duration
                        })}
                    </strong>
                </Text>
                <Text dir="auto">
                    {t("sessionExpirationWarningStaySignedIn", {
                        defaultValue: translations.staySignedIn
                    })}
                </Text>
            </TextContent>
        </Modal>
    );
}
