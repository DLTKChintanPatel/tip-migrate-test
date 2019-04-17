// LINT_TAG C965B1E2706BA5AF13E9010A00704F8C2EEC518106B02A02C95397B3C25B0951
'use strict';
import $log from 'hlog';
import RiSkipLotGeneralController from '../riSkipLotGeneral.controller'
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';

class RiSkipLotGeneralFormViewController extends RiSkipLotGeneralController {
    constructor(riSkipLotGeneralFormViewService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $location, $timeout, riSkipLotGeneralService, messageDialogBoxService) {
        super("riSkipLotGeneralFormView", riSkipLotGeneralService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riSkipLotGeneralFormViewService = riSkipLotGeneralFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiSkipLotTmplRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_SKIP_LOT_GENERAL_RECORD_CHANGED', function (event, arg) {
            if(self.domain.newRecord) {
                self.changeRecordTo(self.getNewRiSkipLotTmplRecord())
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });
        
        $scope.$on('SAVE_RI_SKIP_LOT_GENERAL_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.RIfrmRISkipLotTmpl70 && this.userData.menuAccessMap.RIfrmRISkipLotTmpl70.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }
        
    getNewRiSkipLotTmplRecord() {
        return {
            businessUnit: this.userData.businessUnit,
            rstatus: 'A',
            qualLotsReq: 1
        }
    }

    saveData(){
        let params = {
            riSkipLotTmplRecord: {
                ...this.record
            },
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit
        };

        this.riSkipLotGeneralFormViewService.updateSaveRiSkipLotTmpl(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                if(data.message === 'DUPLICATE_RI_SKIP_LOT_TMEMPLATE' || data.message == 'PLEASE_ENTER_A_VALID_PART_GROUP') {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#partGroup').focus();
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.riSkipLotTmplRecord){
                this.domain.currentSelectedRecord = data.riSkipLotTmplRecord;
                let index = this.domain.originalGridData.findIndex(item => item.partGroup == this.domain.currentSelectedRecord.partGroup);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.partGroup == this.domain.currentSelectedRecord.partGroup);
                if(index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.clearFlags();
                this.Scope.$broadcast('RI_SKIP_LOT_GENERAL_RECORD_CHANGED');
            }
        })
    }

    openPartGroupFindForm() {
        if(this.domain.newRecord && !this.domain.isScreenReadOnly) {
            angular.element( '#partGroupQuery' ).modal( 'show' );
            openPartGroupFindForm(this);
        }
    }

    partGroupFindFormGridClickOK( selectedRow ){
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow[0].partGroup){
            this.record.partGroup = selectedRow[0].partGroup;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default RiSkipLotGeneralFormViewController;
