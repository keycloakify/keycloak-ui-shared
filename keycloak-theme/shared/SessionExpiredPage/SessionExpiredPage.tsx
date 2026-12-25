/* eslint-disable */

import { useTranslation } from "react-i18next";
import {
    Bullseye,
    Button,
    EmptyState,
    EmptyStateActions,
    EmptyStateBody,
    EmptyStateFooter,
    EmptyStateHeader,
    EmptyStateIcon
} from "../@patternfly/react-core";
import { UserClockIcon } from "../@patternfly/react-icons";
import { getTranslations } from "./locales";

/**
 * Where the user lands after having been automatically logged out.
 * Do not render it inside <KeycloakProvider />, it would redirect to the login page.
 */
export function SessionExpiredPage(props: {
    /** Where the user was, it is the target of the "Sign in again" link. */
    returnToUrl: string;
    /** The user is logged out, i18n no longer knows what language they use. */
    language: string;
}) {
    const { returnToUrl, language } = props;

    const { t } = useTranslation(undefined, { lng: language });

    const translations = getTranslations({ language });

    return (
        <Bullseye style={{ minHeight: "100vh" }}>
            <EmptyState variant="lg">
                <EmptyStateHeader
                    headingLevel="h1"
                    titleText={t("sessionExpiredPageTitle", { defaultValue: translations.title })}
                    icon={<EmptyStateIcon icon={UserClockIcon} />}
                />
                <EmptyStateBody dir="auto" style={{ textWrap: "balance" }}>
                    {t("sessionExpiredPageMessage", { defaultValue: translations.message })}
                </EmptyStateBody>
                <EmptyStateFooter>
                    <EmptyStateActions>
                        <Button variant="primary" component="a" href={returnToUrl}>
                            {t("sessionExpiredPageSignInAgain", {
                                defaultValue: translations.signInAgain
                            })}
                        </Button>
                    </EmptyStateActions>
                </EmptyStateFooter>
            </EmptyState>
        </Bullseye>
    );
}
