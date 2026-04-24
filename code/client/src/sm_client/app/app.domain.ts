import { Injectable } from "@angular/core";
import { EventQueueService } from "./appEvent/event.queue.service";
import { CleanUpEvents } from "./components/baseComponent.controller";
import { DomainInterface } from "./interfaces/domain.interface";
export type AppDomainEvents = "ESCAPE_PRESSED_MODAL_CLOSED" | "DEL_BUTTON_PRESSED" | "USER_DATA_CHANGED_DUE_TO_BU_CHANGE" 
    | "DASHBOARD_MENU_ITEM.OPEN_ADD_CHART_MODAL" | "LANGUAGE_READY" | "UPDATE_LANG" | "BUSINESS_UNIT_CHANGED"
    | "CHANGE_BUSINESS_UNIT_TO" | "UPDATE_STEP_NC_STATUS" | "GET_TC_LOWER_LEVEL_LIST" | "GT_ASSET_TYPE_STOCK_ROOM_COMBO_CHANGED" 
    | CleanUpEvents | "IP_INSP_CREATED_UPDATE_OP_STATUS" | "REFRESH_CURRENT_DATA" | "UPDATED_INSPECTION_FOR_OPERATION"
    | "TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER" | "CHANGE_WORKFLOW_FROM_FAVORITE" | "LOGOUT"
    | "FORCE_PASSWORD_CHANGE_LOGIN" | "FORCE_PIN_CHANGE_LOGIN"
    | "FORCE_PASSWORD_CHANGE_DONE" | "FORCE_PIN_CHANGE_DONE"
    | "RESET_PASSWORD_FROM_LOGIN" | "RESET_PIN_FROM_LOGIN";

@Injectable({
    providedIn: "root"
})
export class AppDomain extends EventQueueService<AppDomainEvents, any> implements DomainInterface{
    userData: any;
    currentScreenName: string;
    topicSubscribers: any[];
   
    constructor () {
        super();
        this.userData = {};
        this.topicSubscribers = [];
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }
        
    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
    }
}
