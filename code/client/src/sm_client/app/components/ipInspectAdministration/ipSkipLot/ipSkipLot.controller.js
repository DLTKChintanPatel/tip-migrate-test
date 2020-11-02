// LINT_TAG 38FFC69D7BAE9A69329DE528E6B915B9EF18B7B730B3F2D420847D30325C7016
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpSkipLotController extends ComponentController {
    constructor(name, ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.ipSkipLotService = ipSkipLotService;
        this.dataService = dataService;
        this.domain = ipSkipLotDomain;
        this.scope = $scope;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        $log.info("IiSkipLot:", this);
        if (!this.vari) {
            this.initLanguage(this.timeout);
        }

        let self = this;
        this.scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        super.activate();
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.originalGridData && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.originalGridData && this.domain.currentRecordIndex < (this.domain.originalGridData.length - 1);
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.visibleItems[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.scope.$broadcast('RECORD_CHANGED');
    }

    navToListTab() {
        this.$state.go('app.ipskiplot.ipskiplotlist');
    }

    navToFormViewTab() {
        this.$state.go('app.ipskiplot.ipskiplotformview');
    }
}

export default IpSkipLotController;
