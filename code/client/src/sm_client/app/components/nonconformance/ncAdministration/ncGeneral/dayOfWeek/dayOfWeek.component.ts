// LINT_TAG 35EF68DED0CF285752C1C1403BC869F7314FBF9BF374965053FE2EE44969F687
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../../../../services/navigation.service';

import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DayOfWeekService } from './dayOfWeek.service';
import { DayOfWeekDomain } from './dayOfWeek.domain';
import { DayOfWeekCommonController } from './dayOfWeekCommon.controller';
import { GAgeHours } from 'src/sm_client/app/common/dataservice/domain/gAgeHours.model';

@Component({
    selector: 'day-of-week',
    templateUrl: 'dayOfWeek.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})

export class DayOfWeek extends DayOfWeekCommonController implements OnInit, OnDestroy{
    dayOfWeekService: DayOfWeekService;
    angularDataService: AngularDataService;
    domain: DayOfWeekDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    confirmDelete: any;

    dayDataEdited: boolean;
    recordEdited: boolean;
    disabledNavigationBar: boolean;
    screenIsViewOnly: boolean;
    tempDayArray: number[];
    selectedDayOfWeekIndex: number;
    objectData: {
        currentSelectedData: GAgeHours,
        currentSelectedDay: { 
            day?: string,
            dow?: number,
        },
    };
    dayOfWeekListData: any;
    dayOfWeekListDataInDb: any;
    currentSelectedDay: any;
    copyCurrentSelectedDay: any;
    copyDayOfWeekListData: any;
    copyListOfDays: any;
    listOfDays: any;
    availableDays: any;
    constructor(dayOfWeekService: DayOfWeekService, angularDataService: AngularDataService,
        dayOfWeekDomain: DayOfWeekDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService){
            super('dayOfWeek', angularDataService, navigationService, dayOfWeekDomain, tipSharedService);

            this.dayOfWeekService = dayOfWeekService;
            this.angularDataService = angularDataService;
            this.domain = dayOfWeekDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;

            this.validateUnAuthorizedAccess("MDfrmDayOfWeek953", "NOT_AUTHORIZED");
            this.screenIsViewOnly = this.userData.menuAccessMap.MDfrmDayOfWeek953.accessType == 'E' ? false : true;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.objectData = {
            currentSelectedData: {
                h1: "",
                h2: "",
                h3: "",
                h4: "",
                h5: "",
                h6: "",
                h7: "",
                h8: "",
                h9: "",
                h10: "",
                h11: "",
                h12: "",
                h13: "",
                h14: "",
                h15: "",
                h16: "",
                h17: "",
                h18: "",
                h19: "",
                h20: "",
                h21: "",
                h23: "",
                h24: "",
                hrs:0
            },
            currentSelectedDay: {},
        };
        this.dayOfWeekListData = [];
        this.loadDayOfWeek();
    }

    loadDayOfWeek() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dayOfWeekService.getDayOfWeekData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('dayOfWeekData: ', data);
                if (data?.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.storingDayList(data);
                    this.dayDataEdited = false;
                }
            });
    }

    addDayData() {
        this.copyCurrentSelectedDay = lodash.cloneDeep(this.objectData.currentSelectedDay);
        this.copyListOfDays = lodash.cloneDeep(this.listOfDays);
        this.objectData.currentSelectedData = {};
        this.objectData.currentSelectedDay = {};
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
        this.listOfDays = lodash.cloneDeep(this.copyListOfDays);
        this.dayOfWeekListData = lodash.cloneDeep(this.dayOfWeekListDataInDb);
        this.currentSelectedDay = lodash.cloneDeep(this.copyCurrentSelectedDay);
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
            this.dayOfWeekService.saveDayData(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('deleteDayData: ', data);
                    if (data?.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.storingDayList(data);
                        this.dayDataEdited = false;
                        this.disabledNavigationBar = false;
                    }
                });
        } else {
            this.warningMessage = this.vari[0].WARRING_SELECT_DAY_OF_WEEK;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    deleteDayData() {
        let params = {
            "dow":          this.objectData.currentSelectedData.dow,
            "businessUnit": this.userData.businessUnit
        };
        this.dayOfWeekService.deleteDayData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('deleteDayData: ', data);
                if (data?.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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
            this.objectData.currentSelectedDay = lodash.cloneDeep(this.listOfDays[0]);
        } else {
            this.objectData.currentSelectedDay = {};
            this.objectData.currentSelectedData = {};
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
        this.copyCurrentSelectedDay = lodash.cloneDeep(this.objectData.currentSelectedDay);
        this.copyListOfDays = lodash.cloneDeep(this.listOfDays);
    }

    updateDay() {
        let data = this.objectData.currentSelectedDay;
        this.setDow(data);
        this.dayChanged(data);
    }

    dataChanged() {
        this.dayDataEdited = true;
        this.disabledNavigationBar = true;
    }

    setDow(currentSelectedDay) {
        switch(currentSelectedDay.day) {
            case this.vari[0].SUNDAY:
                currentSelectedDay.dow = 1;
                break;
            case this.vari[0].MONDAY:
                currentSelectedDay.dow = 2;
                break;
            case this.vari[0].TUESDAY:
                currentSelectedDay.dow = 3;
                break;
            case this.vari[0].WEDNESDAY:
                currentSelectedDay.dow = 4;
                break;
            case this.vari[0].THURSDAY:
                currentSelectedDay.dow = 5;
                break;
            case this.vari[0].FRIDAY:
                currentSelectedDay.dow = 6;
                break;
            case this.vari[0].SATURDAY:
                currentSelectedDay.dow = 7;
                break;
        }
    }

    getWeekDay(dow) {
        let data = {
            day: null,
            dow: null,
        };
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
        this.objectData.currentSelectedDay = lodash.cloneDeep(this.listOfDays[index]);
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
        this.dayOfWeekListDataInDb = lodash.cloneDeep(data.dayOfWeekList);
        this.dayOfWeekListData = lodash.cloneDeep(data.dayOfWeekList);
        this.getWeekOffDays();
    }
}// Missing CommonModule export
