'use strict';

const USER_DATA = new WeakMap();
class User {

    constructor(data){
        USER_DATA.set(this,data);
    }

    getUserData(){
        return USER_DATA.get(this);
    }

    getUserValue(key){
        return this.getUserData().key;
    }


    /**
     * BUISNESS AX
     */

    getLoginId(){
        return this.getUserValue('loginId');
    }

    getBusinessUnit(){
        return this.getUserValue('BusinessUnit');
    }

    getOperation(){
        return this.getUserValue('Operation');
    }

    getOrderNum(){
        return this.getUserValue('OrderNum');
    }

    getSerials(){
        return this.getUserValue('Serials');
    }

    getStepOrder(){
        return this.getUserValue('StepOrder');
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


}

export default User;
