'use strict';
import $log from 'hlog';

/*
TODO: Figure out a better syncLocal strategy

use a watch or something?
 */

const USER_DATA = new WeakMap();
class User {

    constructor(data, $localStorage){
        USER_DATA.set(this,data);
        this.$localStorage = $localStorage;
    }

    syncLocal(){
        $log.info("syncLocal SYNCING");
      
        this.$localStorage.$sync();
        //This code is ran mostly where the user is switching from module to module.  i.e. From NC to IP via Proficy's TIPQA module buttons.
        //The login routine in user.svc.js handles the localstorage postmessage data on the first login. 
        let initialData = angular.fromJson(this.$localStorage.initialData);
        if(initialData){
            let usr = USER_DATA.get(this);
            usr.serials = initialData.serials;
            if(!initialData.subStepOrder) {
                initialData.subStepOrder = 1;  //For Nonconformance, Proficy is not sending the subStepOrder
            }
            //PostMessage data login id should be "loginID" not "loginId".  User object has loginId.
            initialData.loginId = usr.loginId;  //Login process LoginId response takes precedence over localStorage/PostMessage loginId value. 
            USER_DATA.set(this, angular.merge({}, usr, initialData));
            
            $log.info(USER_DATA.get(this));
            //FLUSH
            this.$localStorage.$reset();
        }
    }

    getUserData(){
       // this.syncLocal();
        return USER_DATA.get(this);
    }

    setUserData(newUserData){
        USER_DATA.set(this, newUserData);
    }

    getUserValue(key){
        return this.getUserData()[key];
    }

    /**
    * BUISNESS AX
    */

    setBusinessUnit(businessUnit){
        let currentBu = this.getBusinessUnit();
        if(!angular.equals(currentBu,businessUnit)) {
            $log.info('CURRENT BU = ',currentBu,' setting to ',businessUnit);
            USER_DATA.get(this)['businessUnit'] = businessUnit;
        }
    }

    getAtRework() {
        var key = 'atRework';
        if (this.getUserData().hasOwnProperty(key)) {
            return this.getUserValue(key);
        } else {
            return "n";  //Transistion from IP to NC may not have atRework in user data yet. 
            $log.warn("Attempting to access " + key + " which does not exist");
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
        return angular.isArray(user.serials) && user.serials.length > 0;
    }
}

export default User;
