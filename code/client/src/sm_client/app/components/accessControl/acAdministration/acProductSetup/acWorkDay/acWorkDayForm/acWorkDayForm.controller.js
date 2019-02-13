// LINT_TAG E3E399DB439B6140AD79C09CD5289DBBB4FF5F8891626112DE377A75DD103731
'use strict';
import $log from 'hlog';
import AcWorkDayController from '../acWorkDay.controller';

class AcWorkDayFormController extends AcWorkDayController {
    constructor ( acWorkDayFormService, dataService, $state, acworkdaydomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super( 'acWorkDayList', dataService, acworkdaydomain, acWorkDayFormService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);

        this.service = acWorkDayFormService;
        
        this.dateOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }

        $log.info("locale: ", this.locale);

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("acWorkDays tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });


        $scope.$on('WORK_DAY_RECORD_CHANGE', () => {
            self.changeSelectedRow();
        });
        
        $scope.$on('WORK_DAY_RECORD_SAVE', () => {
            self.saveRecord();
        });

        $scope.$on('WORK_DAY_RECORD_CANCEL', () => {
            self.changeSelectedRow();
        });

        $scope.$on('WORK_DAY_RECORD_CREATED', () => {
            self.changeSelectedRow();
        });

        this.changeSelectedRow();
    }

    wdChangeEvent() {
        if(this.curRec.workDay != this.domain.currentSelectedRecord.workDay) {
            this.domain.recordEdited = true;
        } else {
            this.domain.recordEdited = false;
        }
    }

    changeSelectedRow() {
        this.curRec = angular.copy(this.domain.currentSelectedRecord);
        let realDate = new Date(this.curRec.calendarDate);
        this.curRec.calendarDate = realDate;
        this.textDate = realDate.toLocaleString(this.locale, this.dateOptions);
        this.domain.recordEdited = false;
    }

    saveRecord() {
        this.domain.currentSelectedRecord.workDay = this.curRec.workDay;
        let params = {
            "workDay": this.curRec
        };
        this.service.saveWorkDay(params).then( data => {
            if(data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.success) {
                    this.domain.recordEdited = false;
                }
            }
        });
    }


}

export default AcWorkDayFormController;
