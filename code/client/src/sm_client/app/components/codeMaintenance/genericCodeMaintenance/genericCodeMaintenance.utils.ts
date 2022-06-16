import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from "../../common/enums-angular";

export class GenericCodeMaintenanceUtils {
    constructor() {

    }

    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + "formview",
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
    }
}


export type DomainEventTypes = DOMAIN_EVENT_TYPES.CANCEL_CHANGES | DOMAIN_EVENT_TYPES.CREATE_RECORD | DOMAIN_EVENT_TYPES.RECORD_CHANGED | DOMAIN_EVENT_TYPES.SAVE_CHANGES;
