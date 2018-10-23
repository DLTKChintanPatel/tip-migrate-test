// LINT_TAG 14784C052838A562D451BD5071D1F671F3278635BC807B59513EAE9BE68BF9EE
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
            opens: 'center',
            autoUpdateInput: false
        }, (start, end, label) => {
            this.findForm.lockDateFrom = start.toDate();
            this.findForm.lockDateTo = end.toDate();
        });

        // TODO: Shawon - 10/11/2018 - Need to identify how to remove this code
        angular.element("#record-lock-date-locked").on('apply.daterangepicker', function(ev, picker) {
            $(this).val(picker.startDate.format('MM/DD/YYYY') + ' - ' + picker.endDate.format('MM/DD/YYYY'));
        });

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };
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

        // TODO: Shawon - 10/11/2018 - Need to identify how to remove this code
        angular.element("#record-lock-date-locked").on('apply.daterangepicker', function(ev, picker) {
            $(this).val('');
        });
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
