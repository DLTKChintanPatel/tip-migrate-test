// LINT_TAG 2850262E5C7711E74FF90A6F297A13FDF91163A3FF7C4BA222BCC85F3B095E57
'use strict';
import $log from 'hlog';
import JsBarcode from 'jsbarcode';
import ComponentController from './../../components.controller';

class ViewAllocationsController extends ComponentController {
    constructor ( name, dataService, viewAllocationsDomain, viewAllocationsService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = viewAllocationsDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewAllocationsService = viewAllocationsService;
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("ViewAllocationsController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    prevRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.viewAllocationsListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.viewAllocationsListGridData.length - 1;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.viewAllocationsListGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.viewAllocationsListGridData && this.domain.currentRecordIndex < ( this.domain.viewAllocationsListGridData.length - 1 ) ) ? true : false;
    }

    getPwAdmin(e) {
        const self = this;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'TCM'
        };

        this.dataService.getModuleSetupData(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.pwAdmin = data.data.tcmPwadmin;
                    self.timeout(() => {
                        e.component.option({
                            "disabled": !self.domain.pwAdmin.conditionalFormattingAllowance
                        });
                    }, 0);
                }
            });
    }

    printLabel() {
        if (!this.domain.currentSelectedRecord.workOrder) return;
        let params = {
            "parentWorkOrder": this.domain.currentSelectedRecord.workOrder,
            "rStatus":         "A"
        };
        let that = this;
        this.dataService.getWOYellowSheetMaterialInfo(params)
            .then(result => {
                let data = result.data;
                if (data.message === null) {
                    that.labelData = data.data;
                    let formattedDate = new Date(that.labelData.utc);
                    formattedDate = formattedDate.toLocaleDateString('en-US');
                    that.labelData.printDate = formattedDate;
                    if (that.labelData['earliestNonCuredAt']) {
                        that.labelData['earliestNonCuredAt'] = new Date(that.labelData['earliestNonCuredAt']).toLocaleString("en-US", { "hour12": false });
                    }
                    that.labelData.children = that.labelData.children.map((item) => {
                        if (item['shelfExpiresAt']) {
                            item['shelfExpiresAt'] = new Date(item['shelfExpiresAt']).toLocaleString("en-US", { "hour12": false });
                        }
                        if (item['roomExpiresAt']) {
                            item['roomExpiresAt'] = new Date(item['roomExpiresAt']).toLocaleString("en-US", { "hour12": false });
                        }
                        return item;
                    });

                    let labelElement = angular.element('#wo-allocation-label1')[0];
                    let opt = {
                        "margin":      0,
                        "filename":    that.labelData.workOrder + '.pdf',
                        "image":       { "type": 'jpeg', "quality": 1.0 },
                        "html2canvas": { "scale": 2 },
                        "jsPDF":       { "unit": 'in', "format": [ 8.0, 11.0 ], "orientation": 'portrait' }
                    };

                    // Build PDF and output to new window
                    that.timeout(() => {
                        html2pdf().set(opt).from(labelElement).toPdf()
                            .get('pdf').then(function (pdf) {
                                pdf.autoPrint();
                                window.open(pdf.output('bloburl'), '_blank');

                                that.labelData = {};
                            });
                    });
                }
            });
    }
}

export default ViewAllocationsController;
