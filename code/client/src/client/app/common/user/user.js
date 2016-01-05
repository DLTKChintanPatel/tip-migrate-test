'use strict';
import $log from 'hlog';

/*
TODO: Figure out a better syncLocal strategy

use a watch or something?
 */

const USER_DATA = new WeakMap();

class User {

    constructor(data, $localStorage) {
        USER_DATA.set(this, data);
        this.$localStorage = $localStorage;
    }
    syncLocal() {
        $log.info('syncLocal SYNCING');
        USER_DATA.set(this, angular.merge({}, USER_DATA.get(this), this.$localStorage.initialData));

        //FLUSH
        this.$localStorage.$reset();
    }
    getUserData() {
        this.syncLocal();
        return USER_DATA.get(this);
    }
    getUserValue(key) {
        return this.getUserData()[key];
    }

    /**
    * BUISNESS AX
    */
    getAtRework() {
        const key = 'atRework';
        if (this.getUserData().hasOwnProperty(key)) {
            return this.getUserValue(key);
        } else {
            throw `Attempting to access ${key} which does not exist`;
        }
    }
    getBusinessUnit() {
        return this.getUserValue('businessUnit');
    }
    getFirstName() {
        return this.getUserValue('firstName');
    }
    getLastName() {
        return this.getUserValue('lastName');
    }
    getLoginId() {
        return this.getUserValue('loginId');
    }
    getMasterBusinessUnit() {
        return this.getUserValue('masterBusinessUnit');
    }
    getOperation() {
        return this.getUserValue('operation');
    }
    getOrderNum() {
        return this.getUserValue('orderNum');
    }
    getRestrictCustomer() {
        return this.getUserValue('restrictCustomer');
    }
    getRestrictSupplier() {
        return this.getUserValue('restrictSupplier');
    }
    getRestrictSupplierSite() {
        return this.getUserValue('restrictSupplierSite');
    }
    getSecurityGroups() {
        return this.getUserValue('securityGroups');
    }
    getSerials() {
        return this.getUserValue('serials');
    }
    getStepOrder() {
        return this.getUserValue('stepOrder');
    }

    setBusinessUnit(businessUnit) {
        const currentBu = this.getBusinessUnit();
        if (!angular.equals(currentBu, businessUnit)) {
            $log.info('CURRENT BU = ', currentBu, ' setting to ', businessUnit);
            USER_DATA.get(this)['businessUnit'] = businessUnit;
        }
    }

}

export default User;
