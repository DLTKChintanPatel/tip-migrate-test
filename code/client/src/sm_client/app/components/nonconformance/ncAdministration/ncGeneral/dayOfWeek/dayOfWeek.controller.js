// LINT_TAG 35EF68DED0CF285752C1C1403BC869F7314FBF9BF374965053FE2EE44969F687
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class DayOfWeekController extends ComponentController {
    constructor(dataService, dayofweekservice, $state, $stateParams, $q, $scope, dayofweekdomain) {
        super('dayofweek', dataService, $state, $q, $scope);
        this.dayofweekservice = dayofweekservice;
        this.domain = dayofweekdomain;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.activate();

        this.validateUnAuthorizedAccess("MDfrmDayOfWeek953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmDayOfWeek953.accessType == "V") {
            this.screenIsViewOnly = true;
        }

        var self = this;
        $scope.$on('$stateChangeStart', function (event) {
            if (self.disabledNavigationBar || self.dayDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#dayOfWeekWarningModal').modal('show');
            }
        });
        $scope.$on('tip:logout', () => {
            $log.info("dayOfWeek tip:logout");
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
    }

    activate() {
        this.objectData = {};
        this.dayOfWeekListData = [];
        this.loadDayOfWeek();
    }

    loadDayOfWeek() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getDayOfWeekData(params)
            .then(data => {
                $log.info('dayOfWeekData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#dayOfWeekWarningModal').modal('show');
                } else {
                    this.storingDayList(data);
                    this.dayDataEdited = false;
                }
            });
    }

    addDayData() {
        this.copyCurrentSelectedDay = angular.copy(this.objectData.currentSelectedDay);
        this.copyListOfDays = angular.copy(this.listOfDays);
        this.objectData.currentSelectedData = {};
        this.objectData.currentSelectedDay = "";
        this.listOfDays = [];
        this.dayDataEdited = true;
        this.disabledNavigationBar = true;
        this.tempDayArray = [ 1, 2, 3, 4, 5, 6, 7 ];
        this.availableDays = [];
        if (this.copyListOfDays.length > 0) {
            for (var i = 0; i < this.copyListOfDays.length; i++) {
                this.tempDayArray = this.remove(this.tempDayArray, this.copyListOfDays[i].dow);
            }
            this.availableDays = this.tempDayArray;
            for (var j = 0; j < this.availableDays.length; j++) {
                let day;
                day = this.getWeekDay(this.availableDays[j]);
                this.listOfDays.push(day);
            }
        } else {
            for (var k = 0; k < this.tempDayArray.length; k++) {
                let day;
                day = this.getWeekDay(this.tempDayArray[k]);
                this.listOfDays.push(day);
            }
        }
    }

    remove(array, element) {
        return array.filter(e => e !== element);
    }

    dayCancelChanges() {
        this.listOfDays = angular.copy(this.copyListOfDays);
        this.dayOfWeekListData = angular.copy(this.dayOfWeekListDataInDb);
        this.currentSelectedDay = angular.copy(this.copyCurrentSelectedDay);
        this.copyCurrentSelectedDay = "";
        this.copyDayOfWeekListData = [];
        this.dayDataEdited = false;
        this.disabledNavigationBar = false;
        this.updateNavigationData(this.selectedDayOfWeekIndex);
    }

    saveDayData() {
        if (this.objectData.currentSelectedDay.dow) {
            if (!this.objectData.currentSelectedData.gageHoursPk) {
                this.objectData.currentSelectedData.dow = this.objectData.currentSelectedDay.dow;
                this.objectData.currentSelectedData.businessUnit = this.userData.businessUnit;
                this.objectData.currentSelectedData.gageHoursPk = 0;
            }
            let params = {
                "gAgeHours":    this.objectData.currentSelectedData,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.saveDayData(params)
                .then(data => {
                    $log.info('deleteDayData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#dayOfWeekWarningModal').modal('show');
                    } else {
                        this.storingDayList(data);
                        this.dayDataEdited = false;
                        this.disabledNavigationBar = false;
                    }
                });
        } else {
            this.warningMessage = this.vari[0].WARRING_SELECT_DAY_OF_WEEK;
            angular.element('#dayOfWeekWarningModal').modal('show');
        }
    }

    deleteDayData() {
        let params = {
            "dow":          this.objectData.currentSelectedData.dow,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.deleteDayData(params)
            .then(data => {
                $log.info('deleteDayData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#dayOfWeekWarningModal').modal('show');
                } else {
                    this.storingDayList(data);
                }
            });
    }

    getWeekOffDays() {
        this.listOfDays = [];
        for (var i = 0; i < this.dayOfWeekListData.length; i++) {
            let day;
            day = this.getWeekDay(this.dayOfWeekListData[i].dow);
            this.listOfDays.push(day);
        }
        if (this.dayOfWeekListData.length > 0) {
            this.dayChanged(this.listOfDays[0]);
            this.objectData.currentSelectedDay = this.listOfDays[0];
        }
    }

    dayChanged(data) {
        let dow = null;
        if (data.dow) {
            dow = data.dow;
            this.selectedDayOfWeekIndex = this.dayOfWeekListData.findIndex(item => item.dow == dow);
        }
        let obj = this.dayOfWeekListData.find((o) => {
            return o.dow == dow;
        });
        if (obj) {
            this.objectData.currentSelectedData = obj;
        } else {
            this.objectData.currentSelectedData = {};
        }
        this.copyCurrentSelectedDay = angular.copy(this.objectData.currentSelectedDay);
        this.copyListOfDays = angular.copy(this.listOfDays);
    }

    updateDay() {
        let data = this.objectData.currentSelectedDay;
        this.dayChanged(data);
    }

    dataChanged() {
        this.dayDataEdited = true;
        this.disabledNavigationBar = true;
    }

    getWeekDay(dow) {
        let data = {};
        switch (dow) {
            case 1:
                data.day = this.vari[0].SUNDAY;
                data.dow = dow;
                break;
            case 2:
                data.day = this.vari[0].MONDAY;
                data.dow = dow;
                break;
            case 3:
                data.day = this.vari[0].TUESDAY;
                data.dow = dow;
                break;
            case 4:
                data.day = this.vari[0].WEDNESDAY;
                data.dow = dow;
                break;
            case 5:
                data.day = this.vari[0].THURSDAY;
                data.dow = dow;
                break;
            case 6:
                data.day = this.vari[0].FRIDAY;
                data.dow = dow;
                break;
            case 7:
                data.day = this.vari[0].SATURDAY;
                data.dow = dow;
        }
        return data;
    }

    //navigation
    prevRecord() {
        if (this.dayOfWeekListData && this.dayOfWeekListData.length > 1 && this.selectedDayOfWeekIndex > 0) {
            this.selectedDayOfWeekIndex--;
            this.updateNavigationData(this.selectedDayOfWeekIndex);
        }
    }

    nextRecord() {
        if (this.dayOfWeekListData && this.dayOfWeekListData.length > 1 && this.selectedDayOfWeekIndex < this.dayOfWeekListData.length - 1) {
            this.selectedDayOfWeekIndex++;
            this.updateNavigationData(this.selectedDayOfWeekIndex);
        }
    }

    firstRecord() {
        if (this.dayOfWeekListData && this.dayOfWeekListData.length > 1) {
            this.selectedDayOfWeekIndex = 0;
            this.updateNavigationData(this.selectedDayOfWeekIndex);
        }
    }

    lastRecord() {
        if (this.dayOfWeekListData && this.dayOfWeekListData.length > 1) {
            this.selectedDayOfWeekIndex = this.dayOfWeekListData.length - 1;
            this.updateNavigationData(this.selectedDayOfWeekIndex);
        }
    }

    updateNavigationData(selectedDayOfWeekIndex) {
        this.objectData.currentSelectedData = this.dayOfWeekListData[selectedDayOfWeekIndex];
        let dayInfo = this.getWeekDay(this.objectData.currentSelectedData.dow);
        let index = this.listOfDays.findIndex(item => item.dow == dayInfo.dow);
        this.objectData.currentSelectedDay = this.listOfDays[index];
    }

    allowFirst() {
        let result = (this.selectedDayOfWeekIndex > 0 ? true : false);
        if (this.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.selectedDayOfWeekIndex > 0 ? true : false);
        if (this.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.dayOfWeekListData) {
            result = (this.selectedDayOfWeekIndex < (this.dayOfWeekListData.length - 1) ? true : false);
            if (this.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.dayOfWeekListData) {
            result = (this.selectedDayOfWeekIndex < (this.dayOfWeekListData.length - 1) ? true : false);
            if (this.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    storingDayList(data) {
        this.dayOfWeekListDataInDb = angular.copy(data.data.dayOfWeekList);
        this.dayOfWeekListData = angular.copy(data.data.dayOfWeekList);
        this.getWeekOffDays();
    }
}
export default DayOfWeekController;