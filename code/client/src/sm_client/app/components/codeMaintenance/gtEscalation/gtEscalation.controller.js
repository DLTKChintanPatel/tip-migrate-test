// LINT_TAG 14003E5EBFA68FBC2A7F68124D6A1A2E3F62F4A9056CA500AD409C8841367D4C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
//import GridController from '../../../../grid/grid.controller';

class GTEscalationController extends ComponentController {
    constructor(name, dataService, gtescalationdomain, gtescalationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = gtescalationdomain;
        this.gtescalationservice = gtescalationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if (this.userData.gtData.gtAccessMap.GTfrmGtEscalation476.accessType == "V" || !this.userData.gtData.gtAccessMap.GTfrmGtEscalation476.accessType) {
            this.domain.screenIsViewOnly = true;
        }
    }
    saveEscalationData() {
        this.Scope.$broadcast('SAVE_ESCALATION_DATA');
    }
    rowCancelChanges() {
        this.Scope.$broadcast('CANCEL_ESCALATION_UPDATE');
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    navigateToListTab() {
        this.$state.go('app.gtescalation.gtescalationlist');
    }

    navigateToResultTab() {
        this.$state.go('app.gtescalation.gtescalationresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.escalationListGridData && this.domain.escalationListGridData.length > 1 && this.domain.selectedEscalationIndex > 0) {
            this.domain.selectedEscalationIndex--;
            this.domain.selectedEscalation = this.domain.escalationListGridData[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('GT_CHANGED');
        }
    }

    nextRecord() {
        if (this.domain.escalationListGridData && this.domain.escalationListGridData.length > 1 && this.domain.selectedEscalationIndex < this.domain.escalationListGridData.length - 1) {
            this.domain.selectedEscalationIndex++;
            this.domain.selectedEscalation = this.domain.escalationListGridData[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('GT_CHANGED');
        }
    }

    firstRecord() {
        if (this.domain.escalationListGridData && this.domain.escalationListGridData.length > 1) {
            this.domain.selectedEscalationIndex = 0;
            this.domain.selectedEscalation = this.domain.escalationListGridData[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('GT_CHANGED');
        }
    }

    lastRecord() {
        if (this.domain.escalationListGridData && this.domain.escalationListGridData.length > 1) {
            this.domain.selectedEscalationIndex = this.domain.escalationListGridData.length - 1;
            this.domain.selectedEscalation = this.domain.escalationListGridData[this.domain.selectedEscalationIndex];
            this.Scope.$broadcast('GT_CHANGED');
        }
    }

    allowFirst() {
        let result = (this.domain.selectedEscalationIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedEscalationIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.escalationListGridData) {
            result = (this.domain.selectedEscalationIndex < (this.domain.escalationListGridData.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.escalationListGridData) {
            result = (this.domain.selectedEscalationIndex < (this.domain.escalationListGridData.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.escalationList.slice(),
            "paginate": false
        });
        this.domain.escalationListGridData = this.domain.mapSource.store()._array.slice();
    }
}
export default GTEscalationController;