'use strict';
import $log from 'hlog';
import { UserLoginResponseDTO } from '../dataservice/dto/userLoginResponseDTO.model';
import lodash from 'lodash';

/*
TODO: Figure out a better syncLocal strategy

use a watch or something?
 */

export class User {

    userData: UserLoginResponseDTO;
    businessUnit: string;

    constructor(data: UserLoginResponseDTO){
        this.userData = data;
    }

    getUserData(){
        return this.userData;
    }

    setUserData(newUserData: UserLoginResponseDTO){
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
            $log.info('CURRENT BU = ',currentBu,' setting to ',businessUnit);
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

