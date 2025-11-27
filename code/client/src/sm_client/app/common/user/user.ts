'use strict';
// MIGRATION: Replaced hlog with custom logger service
import { UserLoginResponseDTO } from '../dataservice/dto/userLoginResponseDTO.model';
// MIGRATION: Fixed lodash import for esModuleInterop compatibility
import * as lodash from "lodash";
import { LicenseResponseDTO } from '../dataservice/dto/licenseResponseDTO.model';
import { MenuItemDTO } from '../dataservice/dto/menuItemDTO.model';
import { GtPwadmin } from '../dataservice/domain/gtPwadmin.model';
import { GtType } from '../dataservice/domain/gtType.model';
import { AcGtAccess } from '../dataservice/domain/acGtAccess.model';

/*
TODO: Figure out a better syncLocal strategy

use a watch or something?
 */

export class User {

    userData: UserData;
    businessUnit: string;

    constructor(data: UserData){
        this.userData = data;
    }

    getUserData(){
        return this.userData;
    }

    setUserData(newUserData: UserData){
        this.userData = newUserData;
    }

    getUserValue(key: string){
        return this.getUserData()[key];
    }

    /**
    * BUISNESS AX
    */

    setBusinessUnit(businessUnit: string){
        let currentBu = this.getBusinessUnit();
        if(!lodash.isEqual(currentBu,businessUnit)) {
            // TODO: Fix hlog usage - $log.info('CURRENT BU = ',currentBu,' setting to ',businessUnit);
            this.userData['businessUnit'] = businessUnit;
        }
    }

    getAtRework() {
        var key = 'atRework';
        if (this.getUserData().hasOwnProperty(key)) {
            return this.getUserValue(key);
        } else {
            return "n";  //Transistion from IP to NC may not have atRework in user data yet. 
        }
    }

    getLoginId(){
        return this.getUserValue('loginId');
    }

    getBusinessUnit(){
        return this.getUserValue('businessUnit');
    }

    getLoginSessionID(){
        return this.getUserValue('loginSessionID');
    }

    getOperation(){
        return this.getUserValue('operation');
    }

    getOrderNum(){
        return this.getUserValue('orderNum');
    }

    getSerials(){
        return this.getUserValue('serials');
    }

    getStepOrder(){
        return this.getUserValue('stepOrder');
    }

    getRestrictCustomer(){
        return this.getUserValue('restrictCustomer');
    }

    getRestrictSupplier(){
        return this.getUserValue('restrictSupplier');
    }

    getRestrictSupplierSite(){
        return this.getUserValue('restrictSupplierSite');
    }

    getFirstName(){
        return this.getUserValue('firstName');
    }

    getLastName(){
        return this.getUserValue('lastName');
    }
    
    getIsSerialized(){
        let user = this.getUserData();
        return lodash.isArray(user.serials) && user.serials.length > 0;
    }
}

export interface UserData extends Omit<UserLoginResponseDTO, "licenseInfo"> {
    gtData?: GtData;
    licenseInfo?: LicenseResponseDTO & {
        licenseType?: string;
    };
    agentOptionsString?: string;
    agentStatusPk?: number;
    agentPk?: number;
    agentServer?: string;
    agentType?: string;
    mrpType?: string;
    interfaceOptions?: any;
    interfaceType?: string;
    erpProperties?: any;
    erpPropertiesString?: string;
    DbConnUrl?: string;
    agentOptions?: any;
    workCenter?: string;
    SchemaPassword?: string;
    SchemaName?: string;
    InterfaceDbType?: string;
    HostProfileName?: string;
    timeZoneId?: string;
    profileName?: string;
    deleteProfile?: boolean;
    isCreating?: boolean;
    revisedBy?: string;
    dateRevised?: any;
    mrpVersion?: string;
    dbConnUrl?: string;
    interfaceDbType?: string;
    timeZoneInfo?: any;
    hostProfileName?: string;
    notifiTemplt?: string;
}

export interface GtData {
    gtTypeObj?: GtType,
    gtype?: string,
    stockRoom?: string,
    gtAccessMap?: { [key: string]: MenuItemDTO },
    gtPwadmin?: GtPwadmin,
    stockRoomDesc?: string,
    gtTypeDesc?: string,
    stockRoomList?: AcGtAccess[],
    gtTypeChanged?: boolean
}