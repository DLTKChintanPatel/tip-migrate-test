'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcCreateController extends NonConformanceController {
    constructor($state, $stateParams, NCCreateService, dataService, $q) {
        super('nccreate', dataService, $state, $q);
        if ($stateParams.ncCreateObj == null) {

            this.name = 'nccreate';
            this.$state = $state;
            this.$stateParams = $stateParams;
            this.ncCreateService = NCCreateService;

            this.ncData = {};
            this.ncDataLoaded = false;
            this.defectCodesLoaded = false;
            this.defectLocationsLoaded = false;
            this.ncParam = $stateParams.nonconformanceListDto;
            this.ncSerial = $stateParams.ncSerial;
            this.businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
            this.loginId = this.$state.$current.locals.globals.user.getLoginId();
            this.hostData = this.$state.$current.locals.globals.userService.postMessageData;
            $log.info(`PostMessageData${this.hostData}`);

            this.fromNCList = this.$state.previousState.name === 'app.nonconformance.nclist';
            this.fromNCSerial = this.$state.previousState.name === 'app.nonconformance.ncserialnumbersassign';
            this.fromIP = this.$state.previousState.name === 'app.ipinspection.ipnccriteriaselect';
            this.currentNumber = 0;
            this.letterHighest = 'A';
            this.defectCode = {};
            this.defectLocation = {};
            this.defectCodes = [{ "defectCodes": '', "defLongDesc": '' }];
            this.defectLocations = [{ "defectLocation": '', "defLocDesc": '' }];
            this.ncLineItem =
            {
                "ncsn": 0,
                "ncLetter": this.getLetterFromNumber(this.currentNumber),
                "revision": 0,
                "businessUnit": this.businessUnit,
                "defectCode": '',
                "loginid": this.loginId,
                "defectQty": 0,
                "description": '',
                "nclineMtsn": 0,
                "attachmentGrp": 0,
                "dispPn": null,
                "dispPnSn": null,
                "modLinkFrom": '',
                "defectLocation": '',
                "modLinkSN": 0,
                "referenceDesignator": '',
                "serials": [],
                "isTextRevised": 'F'
            };
            if (!this.fromNCList) {
                //Only some fields need to be filled in.  The server create method populates many.
                this.ncData.businessUnit = this.businessUnit;
                this.ncData.ncType = this.hostData.ncType;
                this.ncData.ncTypeRev = 0;
                this.ncData.ncnumber = this.ncData.ncType + '-NEW';
                this.ncData.workOrder = this.hostData.orderNum;
                this.ncData.operationCode = this.hostData.operation;
                this.ncData.stepOrder = this.hostData.stepOrder;
                this.ncData.stepOrderSub = this.hostData.subStepOrder;
                this.ncData.ncDrawRev = this.hostData.drawingRev;
                this.ncData.ncDrawNum = this.hostData.drawingNum;
                this.ncData.ncLotQty = this.hostData.lotQty;
                this.ncData.ncQtyInsp = this.hostData.inspectionQty;
                if (!this.ncData.ncQtyInsp) {
                    this.ncData.ncQtyInsp = this.hostData.serials.length;
                }
                this.ncData.ncQtyNc = this.hostData.ncQty;
                if (!this.ncData.ncQtyNc) {
                    this.ncData.ncQtyNc = this.ncSerial.length;
                }
                this.ncData.ncFactoryCode = this.hostData.factory;
                this.ncData.ncLocation = this.hostData.location;
                this.ncData.ncProgramcode = this.hostData.programCode;
                this.ncData.ncSupPn = this.hostData.supplierPart;
                this.ncData.ncBuyer = this.hostData.buyer;
                this.ncData.ncSummary = this.hostData.summary;
                this.ncData.customerNumber = this.hostData.customerNum;
                this.ncData.ncCommodity = this.hostData.commodity;
                this.ncData.ncContract = this.hostData.contract;
                this.ncData.ncProject = this.hostData.project;
                this.ncData.ncPriority = this.hostData.priority;
                this.ncData.ncPnCost = this.hostData.partCost;
                this.ncData.workCenter = this.hostData.workCenter;
                this.ncData.loginId = this.loginId;
                this.ncData.ncWhoResp = this.loginId;
                this.ncData.seralized = this.ncSerial.length > 0;
                if (this.fromIP) {
                    this.ncData.modLinkSn = this.ncParam.modLinkSn;
                    this.ncData.modLinkFrom = this.ncParam.modLinkFrom;
                    this.ncData.ncType = this.ncParam.ncType; 
                    this.ncData.traceableElements = this.ncParam.traceableElements;
                    this.ncData.defects = this.ncParam.defects;
                    
                    this.createNCDataFromLinked(this.ncData);
                } else if (this.fromNCSerial) {
                    this.ncData.serialCreate = [];
                    this.ncData.ncline = [
                        {
                            "ncsn": 0,
                            "ncLetter": this.getLetterFromNumber(this.currentNumber),
                            "revision": 0,
                            "businessUnit": this.businessUnit,
                            "defectCode": '',
                            "loginid": this.loginId,
                            "defectQty": 0,
                            "description": '',
                            "nclineMtsn": 0,
                            "attachmentGrp": 0,
                            "dispPn": null,
                            "dispPnSn": null,
                            "modLinkFrom": '',
                            "defectLocation": '',
                            "modLinkSN": null,
                            "referenceDesignator": '',
                            "serials": [],
                            "lineQty": 0
                        }
                    ];
                    if (this.ncSerial.length === 1) {
                        this.ncLineItem.serials.push(this.ncSerial[0].SerialNumber);
                        this.ncLineItem.lineQty = 1;
                        this.ncData.serialCreate.push(
                        {
                            "ncsn": 1,
                            "ncLetter": this.getLetterFromNumber(this.currentNumber),
                            "ncTransactSN": 0,
                            "businessUnit": this.businessUnit,
                            "quantity": 1,
                            "serialNumber": this.ncSerial[0].SerialNumber
                        });
                    }
                    this.ncData.serialMaster = [];
                    for (let i = 0; i < this.ncSerial.length; i++) {
                        this.ncData.serialMaster.push({
                            "businessUnit": this.ncData.businessUnit,
                            "transactSn": 0,
                            "serialNumber": this.ncSerial[i].SerialNumber,
                            "dateCode": null,
                            "heatCode": null,
                            "lotCode": null,
                            "traceCode": null,
                            "quantity": 1,
                            "modLinkTransactSn": null,
                            "modLinkFrom": null
                        });
                    }
                    this.createNCData(this.ncData);
                }
                this.getDefectCodes().then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.defectCodes.push(data[i]);
                        }
                    }
                    this.defectCode = this.defectCodes[0];
                    this.defectCodesLoaded = true;
                });

                this.getDefectLocations().then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.defectLocations.push(data[i]);
                        }
                    }
                    this.defectLocation = this.defectLocations[0];
                    this.defectLocationsLoaded = true;
                });
            } else {
                // this.lockNC({
                //     "businessUnit" : this.businessUnit,
                //     "loginId" : this.loginId,
                //     "ncnumber" : this.ncParam.ncnumber
                // }).then(data =>{
                //     if(data.success){
                this.getNCData({
                    "businessUnit": this.businessUnit,
                    "loginId": this.loginId,
                    "ncnumber": this.ncParam.ncnumber
                }).then(data => {
                    this.isLoaded = true;
                });
                //     }
                // });
            }
        } else {
            for (var obj in $stateParams.ncCreateObj) {
                this[obj] = $stateParams.ncCreateObj[obj];
            }
            this.ncCreateService = NCCreateService;
        }
        var NCCreateObject = this;
        this.closeEvent = function(event) {
            if (event.data === 'iframe_close') {
                NCCreateObject.clickSave();
            }
        };
        if (window.addEventListener) {
            window.addEventListener('message', this.closeEvent, false);
        } else {
            attachEvent('onmessage', this.closeEvent);
        }
    }
    clickReassign() {
        $log.info('clickReassign');
        this.$state.go('app.nonconformance.ncreassign', { ncCreateObj: this });
    }
    clickShowHeader() {
        $log.info('clickShowHeader');

        this.navigateToHeader(null, this.ncData);
    }
    clickSave() {
        $log.info('showclickSaveHeader');
        if (this.currentNumber >= 0) {
            this.writeToExistingLineItem(this.ncLineItem);
        }
        this.saveExistingNCData(this.ncData)
            .then(data => {
                this.unlockNC({
                    "businessUnit": this.businessUnit,
                    "loginId": this.loginId,
                    "ncsn": this.ncData.ncsn
                });
            });
        if(this.fromIP){
            this.navigateBackToIP();
        } else {
            this.navigateToList();            
        }         
    }
    clickProcess() {
        $log.info('clickProcess');
        this.writeToExistingLineItem(this.ncLineItem);
        if (this.validate(this.ncData)) {
            this.saveExistingNCData(this.ncData)
                .then(data => {
                    this.ncCreateService.process(this.ncData)
                        .then(data => {
                            // this.unlockNC({  //Will be unlocked by ncsecuritygrouploginid
                            //     "businessUnit": this.businessUnit,
                            //     "loginId": this.loginId,
                            //     "ncsn": this.ncData.ncsn
                            // });
                            this.$state.go('app.nonconformance.ncsecuritygrouploginid', { ncData: data });
                        });
                });
        }
    }
    clickAllocateDeallocate() {
        if (this.currentNumber < 0) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
        $log.info('clickAllocateDeallocate');
        this.$state.go('app.nonconformance.ncserialnumbersallocatecreate', { ncCreateObj: this });
    }
    clickFirst() {
        $log.info('clickFirst');
        if (this.currentNumber <= 0) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
        this.currentNumber = 0;
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
        this.updateNCValues();
        this.saveExistingNCData(this.ncData);
    }
    clickPrevious() {
        $log.info('clickPrevious');
        if (this.currentNumber <= 0) {
            return;
        }
        this.currentNumber--;
        this.writeToExistingLineItem(this.ncLineItem);
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
        this.updateNCValues();
        this.saveExistingNCData(this.ncData);
    }
    clickNext() {
        $log.info('clickNext');
        if (this.currentNumber < 0 || this.currentNumber >= 701 || this.currentNumber >= this.getNumberFromLetter(this.letterHighest)) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
        this.currentNumber++;
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
        this.updateNCValues();
        this.saveExistingNCData(this.ncData);
    }
    clickLast() {
        $log.info('clickLast');
        if (this.currentNumber < 0 || this.currentNumber == 701 || this.currentNumber == this.getNumberFromLetter(this.letterHighest)) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
        this.currentNumber = this.getNumberFromLetter(this.letterHighest);
        this.ncLineItem = this.getNCLine(this.letterHighest);
        this.updateNCValues();
        this.saveExistingNCData(this.ncData);
    }
    clickAdd() {
        $log.info('clickAdd');
        if (this.letterHighest === 'ZZ') {
            window.alert('You have already created the maximum number of NCLines. Please delete one and try again.');
            return;
        }
        if (this.currentNumber >= 0) {
            this.writeToExistingLineItem(this.ncLineItem);
        }
        this.currentNumber = this.currentNumber != -1 ? this.getNumberFromLetter(this.letterHighest) + 1 : 0;
        this.ncLineItem =
        {
            "ncsn": 0,
            "ncLetter": this.getLetterFromNumber(this.currentNumber),
            "revision": 0,
            "businessUnit": this.businessUnit,
            "defectCode": '',
            "loginid": this.loginId,
            "defectQty": 0,
            "description": '',
            "nclineMtsn": 0,
            "attachmentGrp": 0,
            "dispPn": null,
            "dispPnSn": null,
            "modLinkFrom": '',
            "defectLocation": '',
            "modLinkSN": 0,
            "referenceDesignator": '',
            "serials": [],
            "isTextRevised": 'F'
        };
        if (this.ncSerial.length === 1) {
            this.ncLineItem.serials.push(this.ncSerial[0].SerialNumber);

            this.ncData.serialCreate.push(
            {
                "ncsn": 1,
                "ncLetter": this.getLetterFromNumber(this.currentNumber),
                "ncTransactSN": 0,
                "businessUnit": this.businessUnit,
                "quantity": 1,
                "serialNumber": this.ncSerial[0].SerialNumber
            });
        }
        this.ncData.ncline.push(jQuery.extend(true, {}, this.ncLineItem));
        this.letterHighest = this.ncLineItem.ncLetter;
        this.updateNCValues();
    }
    clickDelete() {
        $log.info('clickDelete');
        this.clickLast();
        if (this.currentNumber == 0) {
            return;
        }
        const index = this.getNCLineIndex(this.getHighestNCLine().ncLetter);
        this.ncData.ncline.splice(index, 1);
        this.currentNumber--;
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
        this.letterHighest = this.getHighestNCLine().ncLetter ? this.getHighestNCLine().ncLetter : '';
        this.updateNCValues();
    }
    clickCancel() {
        $log.info('clickCancel');
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
        this.updateNCValues();
    }
    getNCData(data) {
        return this.ncCreateService.getNonConformances(data).then(data => {
            this.ncData = data;
            if (this.ncData.message) {
                $log.info(`Record Locked : ${this.ncData.message}`);
                alert(`This Record has already been locked by \n${this.ncData.message}`);
            }
            this.ncLineItem = this.getNCLine('A');
            // let qty = 0;
            // if(this.ncData.serialCreate){
            //     for(let i = 0; i < this.ncData.serialCreate.length; i++){
            //         if(this.ncData.serialCreate[i].ncLetter == this.getLetterFromNumber(this.currentNumber)){
            //             qty++;
            //         }
            //     }
            // }
            //this.quantity = qty;

            if (this.ncData.serialMaster && this.ncData.serialCreate) {
                for (let i = 0; i < this.ncData.serialMaster.length; i++) {
                    let found = false;
                    for (let x = 0; x < this.ncData.serialCreate.length && !found; x++) {
                        if (this.ncData.serialMaster[i].serialNumber === this.ncData.serialCreate[x].serialNumber) {
                            found = true;
                        }
                    }
                    this.ncSerial.push({ "Selected": found, "SerialNumber": this.ncData.serialMaster[i].serialNumber });
                }
            }

            if (!this.objectIsEmpty(this.ncLineItem)) {
                this.currentNumber = 0;
                this.letterHighest = this.getHighestNCLine().ncLetter;
                this.getDefectCodes().then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.defectCodes.push(data[i]);
                        }
                    }
                    if (this.defectCodes && this.defectCodes.length > 0) {
                        if (this.ncLineItem && !this.objectIsEmpty(this.ncLineItem)) {
                            let i = 0;
                            let found = false;
                            while (i < this.defectCodes.length && !found) {
                                if (this.defectCodes[i].defectCodes == this.ncLineItem.defectCode) {
                                    found = true;
                                    this.defectCode = this.defectCodes[i];
                                }
                                i++;
                            }
                            if (!found) {
                                this.defectCode = this.defectCodes[0];
                            }
                        }
                    }
                    this.defectCodesLoaded = true;
                });
                this.getDefectLocations().then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.defectLocations.push(data[i]);
                        }
                    }
                    if (this.defectLocations && this.defectLocations.length > 0) {
                        let found = false;
                        if (this.ncLineItem && !this.objectIsEmpty(this.ncLineItem)) {
                            let i = 0;
                            while (i < this.defectLocations.length && !found) {
                                if (this.defectLocations[i].defectLocation == this.ncLineItem.defectLocation) {
                                    found = true;
                                    this.defectLocation = this.defectLocations[i];
                                }
                                i++;
                            }
                        }
                        if (!found) {
                            this.defectLocation = this.defectLocations[0];
                        }
                    }
                    this.defectLocationsLoaded = true;
                });
            }
            this.ncDataLoaded = true;
        });
    }
    createNCData(data) {
        return this.ncCreateService.saveNewNonConformance(data).then(data => {
            this.ncData = data;
            // this.lockNC({
            //     "businessUnit" : this.businessUnit,
            //     "loginId" : this.loginId,
            //     "ncnumber" : this.ncData.ncnumber
            // });
            this.ncDataLoaded = true;
        });
    }
    createNCDataFromLinked(data) {
        return this.ncCreateService.saveNewNonConformanceFromLinked(data).then(data => {
            this.ncData = data;
            // this.lockNC({
            //     "businessUnit" : this.businessUnit,
            //     "loginId" : this.loginId,
            //     "ncnumber" : this.ncData.ncnumber
            // });

            this.ncLineItem = this.getNCLine('A');
  
            if (this.ncData.serialMaster && this.ncData.serialCreate) {
                for (let i = 0; i < this.ncData.serialMaster.length; i++) {
                    let found = false;
                    for (let x = 0; x < this.ncData.serialCreate.length && !found; x++) {
                        if (this.ncData.serialMaster[i].serialNumber === this.ncData.serialCreate[x].serialNumber) {
                            found = true;
                        }
                    }
                    this.ncSerial.push({ "Selected": found, "SerialNumber": this.ncData.serialMaster[i].serialNumber });
                }
            }

            if (!this.objectIsEmpty(this.ncLineItem)) {
                this.currentNumber = 0;
                this.letterHighest = this.getHighestNCLine().ncLetter;
                this.getDefectCodes().then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.defectCodes.push(data[i]);
                        }
                    }
                    if (this.defectCodes && this.defectCodes.length > 0) {
                        if (this.ncLineItem && !this.objectIsEmpty(this.ncLineItem)) {
                            let i = 0;
                            let found = false;
                            while (i < this.defectCodes.length && !found) {
                                if (this.defectCodes[i].defectCodes == this.ncLineItem.defectCode) {
                                    found = true;
                                    this.defectCode = this.defectCodes[i];
                                }
                                i++;
                            }
                            if (!found) {
                                this.defectCode = this.defectCodes[0];
                            }
                        }
                    }
                    this.defectCodesLoaded = true;
                });
                this.getDefectLocations().then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.defectLocations.push(data[i]);
                        }
                    }
                    if (this.defectLocations && this.defectLocations.length > 0) {
                        let found = false;
                        if (this.ncLineItem && !this.objectIsEmpty(this.ncLineItem)) {
                            let i = 0;
                            while (i < this.defectLocations.length && !found) {
                                if (this.defectLocations[i].defectLocation == this.ncLineItem.defectLocation) {
                                    found = true;
                                    this.defectLocation = this.defectLocations[i];
                                }
                                i++;
                            }
                        }
                        if (!found) {
                            this.defectLocation = this.defectLocations[0];
                        }
                    }
                    this.defectLocationsLoaded = true;
                });
            }






            this.ncDataLoaded = true;
        });
    }
    saveExistingNCData(data) {
        $log.info('saveExistingNCData: beginning', data);
        return this.ncCreateService.saveExistingNonConformance(data)
            .then(data => {
                $log.info('saveExistingNCData: end', data);
                // todo deal with errors
                this.ncData = data;
            });
    }
    unlockNC(data) {
        this.ncCreateService.unlock(data);
    }
    lockNC(data) {
        return this.ncCreateService.lock(data);
    }
    process(data) {
        this.ncCreateService.process(data);
    }
    getDefectCodes() {
        const ncRequestDTO = {
            "businessUnit": this.businessUnit,
            "loginId": this.ncData.loginId
        };
        return this.ncCreateService.getDefectCodes(ncRequestDTO);
    }
    getDefectLocations() {
        const ncRequestDTO = {
            "businessUnit": this.businessUnit,
            "loginId": this.ncData.loginId
        };
        return this.ncCreateService.getDefectLocations(ncRequestDTO);
    }
    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }
    getNumberFromLetter(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }
    getNCLine(currentLetter) {
        if (currentLetter != '') {
            if (this.ncData.ncline && this.ncData.ncline.length > 0) {
                for (let i = 0; i < this.ncData.ncline.length; i++) {
                    if (this.ncData.ncline[i].ncLetter === currentLetter) {
                        return jQuery.extend(true, {}, this.ncData.ncline[i]);
                    }
                }
            }
        }
        return {};
    }
    getNCLineIndex(currentLetter) {
        if (this.ncData.ncline && this.ncData.ncline.length > 0) {
            for (let i = 0; i < this.ncData.ncline.length; i++) {
                if (this.ncData.ncline[i].ncLetter === currentLetter) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }
    getHighestNCLine() {
        if (this.ncData.ncline && this.ncData.ncline.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncData.ncline.length; i++) {
                if (this.getNumberFromLetter(this.ncData.ncline[i].ncLetter) > this.getNumberFromLetter(this.ncData.ncline[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return jQuery.extend(true, {}, this.ncData.ncline[largestNCLineIndex]);
        }
        return {};
    }
    writeToExistingLineItem(ncLineItem) {
        const index = this.getNCLineIndex(ncLineItem.ncLetter);
        if (index != -1) {
            ncLineItem.defectCode = this.defectCode.defectCodes;
            ncLineItem.defectLocation = this.defectLocation.defectLocation;
            this.ncData.ncline[index] = jQuery.extend(true, {}, ncLineItem);
        }
    }
    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }
    updateNCValues() {
        this.ncLineItem.lineQty = this.getNCLine(this.getLetterFromNumber(this.currentNumber)).serials.length;
        if (this.defectCodes) {
            for (let i = 0; i < this.defectCodes.length; i++) {
                if (this.defectCodes[i].defectCodes == this.ncLineItem.defectCode) {
                    this.defectCode = this.defectCodes[i];
                }
            }
        }
        if (this.defectLocations) {
            for (let i = 0; i < this.defectLocations.length; i++) {
                if (this.defectLocations[i].defectLocation == this.ncLineItem.defectLocation) {
                    this.defectLocation = this.defectLocations[i];
                }
            }
        }
    }
    validate(data) {
        let message = '';
        for (let i = 0; i < data.serialMaster.length; i++) {
            let found = false;
            for (let x = 0; x < data.serialCreate.length && !found; x++) {
                if (data.serialMaster[i].serialNumber == data.serialCreate[x].serialNumber) {
                    found = true;
                }
            }
            if (!found) {
                message = message.concat(`You have not allocated ${data.serialMaster[i].serialNumber} to a letter yet.\n`);
            }
        }
        for (let i = 0; i < data.ncline.length; i++) {
            if (!data.ncline[i].defectCode) {
                message = message.concat(`Defect code is blank for letter ${data.ncline[i].ncLetter}\n`);
            }
        }
        for (let i = 0; i < data.ncline.length; i++) {
            if (!data.ncline[i].defectLocation) {
                message = message.concat(`Defect location is blank for letter ${data.ncline[i].ncLetter}\n`);
            }
        }
        for (let i = 0; i < data.ncline.length; i++) {
            if (!data.ncline[i].description) {
                message = message.concat(`Nonconformance description is blank for letter ${data.ncline[i].ncLetter}\n`);
            }
        }
        for (let i = 0; i < data.ncline.length; i++) {
            if (data.ncline[i].serials.length < 1) {
                message = message.concat(`You have not allocated any serials for letter ${data.ncline[i].ncLetter}\n`);
            }
        }
        if (message != '') {
            window.alert(message);
        }
        return message == '';
    }
}

export default NcCreateController;
