// LINT_TAG CA69531066607E200B2BF5BD64D7DAF4DCAB4AB6EE67D122D8AD07050CDD5A45
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class RecordLockFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'recordLockFindForm';
        this.dataService = dataService
        this.recordLockFindFormGridContainer = 'recordLockFindFormGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
        angular.element("#record-lock-date-locked").daterangepicker({
            opens: 'center'
        }, (start, end, label) => {
            this.findForm.lockDateFrom = start.toDate();
            this.findForm.lockDateTo = end.toDate();
        });
    }

    initialize(){
        this.recordLockFindFormGridConfig = this.getRecordLockFindFormGridConfig();
        this.recordLockFindFormGridData = [];
        this.findForm ={}
    }

    findRecordLockList(){
        angular.element('#recordLockResult').trigger('click');
        this.recordLockFindFormGridData = [];
        let params ={
            lockSn: this.findForm.lockSn,
            lockBy: this.findForm.lockBy,
            lockDateFrom: this.findForm.lockDateFrom,
            lockDateTo: this.findForm.lockDateTo,
            moduleCode: this.findForm.moduleCode,
            recordLocked: this.findForm.recordLocked == null ? null : (this.findForm.recordLocked ? 'T' : 'F'),
            lockedForOffline: this.findForm.lockedForOffline == null ? null : (this.findForm.lockedForOffline ? 'T' : 'F'),
            businessUnit: this.userData.businessUnit,
        }

        this.dataService.findRecordLockList(params).then(data =>{
            if(data.data.message){
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.recordLockFindFormGridData = data.data.lockFileList;
            }
        });
    }

    getRecordLockFindFormGridConfig(){
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getRecordLockGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e);  
            var dataGrid = getGridInstance(this.recordLockFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        return gridConfig; 
    }

    getRecordLockGridColumns(lang){
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'lockSn',
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lockValue',
                caption: lang.LOCK_VALUE
            },
            {
                alignment: 'center',
                dataField: 'lockBy',
                caption: lang.LOCKED_BY
            },
            {
                alignment: 'center',
                dataField: 'lockDate',
                caption: lang.DATE_LOCKED,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.lockDate);
                }
            },
            {
                alignment: 'center',
                dataField: 'moduleCode',
                caption: lang.MODULE
            },
            {
                alignment: 'center',
                dataField: 'recordLocked',
                caption: lang.LOCK_STATUS
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'lockedForOffline',
                caption: lang.LOCKED_FOR_OFFLINE
            }
        ]

        return columns;
    }

    recordLockGridClickOK(){
        let dataGrid = getGridInstance(this.recordLockFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.recordLockFindFormGridClickOK(selectedRows);  
    }

    recordLockGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
    }

    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }
}

export function openRecordLockFindForm(pageScope){
    angular.element('#recordLockQuery').trigger('click');
    parentScope = pageScope;
}

export default RecordLockFindFormController;