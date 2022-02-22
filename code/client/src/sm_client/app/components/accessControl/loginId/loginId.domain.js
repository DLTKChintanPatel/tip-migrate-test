// LINT_TAG 9D4A99C7E76DD8AD922B8561AEFA367FF82204923A9AF11ABF97BFBC44D81625
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class LoginIdDomain {
    constructor () {
        this.clear();
        // this.mapSource = [];
        // this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
        this.acPwAdmin = null;
        this.savedQuery = null;
        this.gridRefreshClicked = false;
        this.clearNonSetupAttributes();
    }

    clearNonSetupAttributes() {
        this.loginIdGridData = [];
        this.currentLoginIdGridResults = [];
        this.loginIdCountryCodeGridData = [];
        this.currentSelectedLoginIdRecord = {};
        this.currentSelectedLoginIdDetail = {};
        this.preserveCurrentSelectedLoginIdDetail = {};
        this.preserveLoginIdCountryCodeGridData = {};
        this.currentBusinessUnitDetail = {};
        this.preserveCurrentBusinessUnitDetail = {};
        this.addedCountryCodeList = [];
        this.deletedCountryCodeList = [];
        this.digitalSignatureAttachmentSettings = {};
        this.isEditMode = false;
        this.currentBusinessUnitDataModified = false;
        this.loginIdDataModified = false;
        this.countryCodeDataModified = false;
        this.isCreatingNew = false;
        this.showingInactiveRecords = false;
        this.currentRecordIndex = 0;
        this.loginIdQuery = {
            "activeRecords": true
        };
        this.loginIdAssociationGridData = [];
        this.preserveLoginIdAssociationGridData = [];
        this.addedAssociationList = [];
        this.deletedAssociationList = [];
        this.associationDataModified = false;
        this.personnelIdLocked = true;
        this.allAttachmentBarSettings = [];
        this.addOrDeleteProgramCodeAccessList = [];
        this.currentSelectedProgramCodeAccessRecordIndex = -1;
    }

    validateAssociationRowData() {
        if (this.addedAssociationList.length < 1 || this.loginIdAssociationGridData < 1) {
            return null;
        }
        var lastRow = this.loginIdAssociationGridData[this.loginIdAssociationGridData.length - 1];
        if (!lastRow.association) {
            return "ENTER_ASSOCIATION";
        } else if (!lastRow.associationType) {
            return "ENTER_ASSOCIATION_TYPE";
        } else {
            return null;
        }
    }

    dumpToLog () {
        $log.info( 'loginiddomain ', AP.get( this ) );
    }

    static factory () {
        return new LoginIdDomain();
    }
}

export default LoginIdDomain;
