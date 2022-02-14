// LINT_TAG 4A2FEEF59B7B6116616D74C0F8C3A28F7CD8A6E4401CD1FB5F00FF795DEB6C44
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
        this.deletedProgramCodeAccessList = [];
        this.newProgramCodeAccessList = [];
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
