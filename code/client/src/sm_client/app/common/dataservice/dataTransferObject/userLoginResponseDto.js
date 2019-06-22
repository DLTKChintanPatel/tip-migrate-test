'use strict';

import BaseDto from './baseDto';
import AcSecurityGroup from './acSecurityGroup';
import BusinessUnitDto from './businessUnitDto';
import GSetup from './gSetup';

class UserLoginResponseDto extends BaseDto{
    constructor() {
        super();
        this.activateSupplierBySiteCode = null;
        this.allowDenyMap = null;   //private Map allowDenyMap = null;
        this.businessUnit = null;
        this.businessUnitObj = new BusinessUnitDto();
        this.consolidatedSecurityGroup = new AcSecurityGroup();
        this.firstName = null;
        this.isAuthenticated = null;
        this.lastName = null;
        this.loginId = null;
        this.masterBusinessUnit = null;
        this.menuAccessMap = null;  //private Map menuAccessMap = null;
        this.restrictCustomer = null;
        this.restrictSupplier = null;
        this.restrictSupplierSite = null;
        this.securityGroups = [];   // private List securityGroups;
        this.setupObj = new GSetup();
        this.overageDelayInSeconds = 0;  //mob: Added for license verification
    }
}

export default UserLoginResponseDto;
