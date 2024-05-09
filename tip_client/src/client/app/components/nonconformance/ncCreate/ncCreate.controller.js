'use strict';
import $log from '../../../../hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';

class NcCreateController extends NonConformanceController {
    constructor($state, $stateParams, NCCreateService, dataService, $q, $scope, domain) {
        super('nccreate', dataService, $state, $q, $scope);
        this.processReport = {};
        this.descriptionAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        //JPC 3/7/16 ID#31955 attachment bar defaults.  Standard Disp is in the NC module. 
        this.standardDispAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.isFirstTimeLoad = true;
        this.isSerialized = false;
        this.ncTypeData = null;
        this.ncTypeSelectGridConfiguration = null;
        // this.nccdescription = "<!DOCTYPE html><html><head><style>table, th, td {border: 1px solid black;border-collapse: collapse;}</style></head><body><table style='width:100%'><tr><th>Firstname</th><th>Lastname</th><th>Age</th></tr><tr><td>Jill</td><td>Smith</td><td>50</td></tr><tr><td>Eve</td><td>Jackson</td><td>94</td></tr><tr><td>John</td><td>Doe</td><td>80</td></tr></table></body></html>"
        // $("#ncDescription").html(this.nccdescription);
        
           
        

        this.domain = domain;
        let domainData = this.domain.getNcData();
        if (domainData && domainData.fromState) {
            this.fromState = domainData.fromState;
            this.recordIsViewOnly = domainData.readOnly;
            $('#ncDescription').attr('contenteditable',!this.recordIsViewOnly);
        } else {
            this.fromState = $stateParams.fromState ? $stateParams.fromState : this.$state.previousState.name;
            domainData.fromState = this.fromState;
            this.recordIsViewOnly = $stateParams.readOnly;
            domainData.readOnly = this.recordIsViewOnly;
            $('#ncDescription').attr('contenteditable',!this.recordIsViewOnly);
        }
        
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
            // alert(this.ncParam.defects["0"].instructions);
            // $("#ncDescription").html(this.ncParam.defects["0"].instructions);
            this.ncSerial = $stateParams.ncSerial;
            this.businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
            this.loginId = this.$state.$current.locals.globals.user.getLoginId();
            this.hostData = this.$state.$current.locals.globals.user.getUserData();
            $log.info('PostMessageData', this.hostData);
            this.fromNCList = this.fromState === 'app.nonconformance.nclist';
            this.fromNCSerial = this.fromState === 'app.nonconformance.ncserialnumbersassign';
            this.fromNcQtySelect = this.fromState === 'app.nonconformance.ncqtyselect';
            this.fromWOStatus = this.fromState === 'app.wostatus';
            this.fromTestInspectCreate = this.fromState === 'app.testinspect.testinspectcreate';
            this.ipStateData = this.$stateParams.ipStateData;
            this.processMode = this.ipStateData ? this.ipStateData.processMode : ""; //mwi 6/9/2016 #31965
            this.fromIP = this.ipStateData ? true : false;  //this.$state.previousState.name === 'app.ipinspection.ipnccriteriaselect';
            if (this.fromNCSerial || this.fromNcQtySelect) this.fromState = null;  //We are creating an NC standalone (not from IP or TI) so go back to the NC List
            this.createFromLinked = (((this.ncParam) && this.ncParam.modLinkFrom) || this.fromIP)
                && (!this.fromNCList && !this.fromWOStatus && !(this.processMode == 'update'))
            if (this.createFromLinked) {
                this.isSerialized = this.ncParam.isSerialized;
                this.NumberOfSerials = this.ncParam.traceableElements.length;
            } else {
                if (this.ncSerial) {
                    this.isSerialized = this.ncSerial.length > 0;
                    this.NumberOfSerials = this.ncSerial.length;
                }
            }
            //JPC 3/7/16 ID#31955
            this.standardDispData = null;
            this.standardDispGridConfiguration = null;
            this.standardDispModalValue = null;

            //JPC 4/10/16 ID#31953 red-borders
            this.focusId = "";
            this.validations = {
                lineQty: {
                    required: true,
                    invalid: false,
                    tooltip: ""
                },
                defectQty: {
                    required: true,
                    invalid: false,
                    tooltip: ""
                },
                defectLocation: {
                    required: false,
                    invalid: false,
                    tooltip: ""
                },
                defectCode: {
                    required: true,
                    invalid: false,
                    tooltip: ""
                },
                ncDescription: {
                    required: true,
                    invalid: false,
                    tooltip: ""
                },
                referenceDesignator: {
                    required: true,
                    invalid: false,
                    tooltip: ""
                },
                allocateDeallocate: {
                    required: true,
                    invalid: false,
                    tooltip: ""
                }
            }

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
                    "lineQty": 0,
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
            //mwi 6/6/2016 #31965 - added processMode check.  If we are trying to update an existing NC, we do not need
            //to populate all of the NC creation fields.
            if (!this.fromNCList && !this.fromWOStatus && !(this.processMode == "update")) {
                //Only some fields need to be filled in.  The server create method populates many.
                this.ncData.businessUnit = this.businessUnit;
                //this.ncData.ncType = this.hostData.ncType;
                this.ncData.ncTypeRev = 0;
                this.ncData.ncnumber = this.ncData.ncType + '-NEW';
                this.ncData.seralized = this.isSerialized; //this.ncSerial && this.ncSerial.length > 0;
                this.ncData.workOrder = this.hostData.orderNum;
                this.ncData.operationCode = this.hostData.operation;
                this.ncData.stepOrder = this.hostData.stepOrder;
                this.ncData.stepOrderSub = this.hostData.subStepOrder;
                this.ncData.ncDrawRev = this.hostData.drawingRev;
                this.ncData.ncDrawNum = this.hostData.drawingNum;
                if (this.ncParam && this.ncParam.lotQty) {
                    this.ncData.ncLotQty = this.ncParam.lotQty;
                } else {
                    this.ncData.ncLotQty = this.hostData.lotQty;
                }
                if (this.ncParam && this.ncParam.ncQty) {
                    this.ncData.ncQtyNc = this.ncParam.ncQty;
                } else {
                    this.ncData.ncQtyNc = this.hostData.ncQty;
                }
                if (!this.ncData.ncQtyNc) {
                    if (this.ncSerial)
                        this.ncData.ncQtyNc = this.ncSerial.length;
                }
                if (this.ncParam && this.ncParam.inspectionQty) {
                    this.ncData.ncQtyInsp = this.ncParam.inspectionQty;
                } else {
                    this.ncData.ncQtyInsp = this.hostData.inspectionQty;
                }
                if (!this.ncData.ncQtyInsp) {
                    if (this.hostData.serials)
                        this.ncData.ncQtyInsp = this.hostData.serials.length;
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

                if (this.createFromLinked) {
                    // if (this.ncParam.isSerialized === false) {
                    //     this.ncData.ncLotQty = this.ncParam.lotQty;
                    //     this.ncData.ncQtyNc = this.ncParam.lotQty;
                    //     this.ncData.ncQtyInsp = this.ncParam.lotQty;
                    // }
                    this.ncData.modLinkSn = this.ncParam.modLinkSn;
                    this.ncData.modLinkFrom = this.ncParam.modLinkFrom;
                    //this.ncData.ncType = this.ncParam.ncType; 
                    this.ncData.traceableElements = this.ncParam.traceableElements;
                    this.ncData.defects = this.ncParam.defects;
                    this.ncData.ncFactoryCode = this.ncParam.factoryCode; //JPC 4/12/16 ID#32343 use IP fields to create NC.
                    this.ncData.ncLocation = this.ncParam.location;
                    this.ncData.ncProgramcode = this.ncParam.programCode;
                    this.ncData.workCenter = this.ncParam.workCenter;
                    this.ncData.ncContract = this.ncParam.contract;
                    this.ncData.ncCommodity = this.ncParam.commRefNum;
                    this.ncData.ncProject = this.ncParam.project;
                    this.ncData.ncPartCriticality = this.ncParam.partCriticalityCode;
                    this.ncData.ncDrawRev = this.ncParam.drawingRev;
                    //this.createNCDataFromLinked(this.ncData);
                } else if (this.fromNCSerial || this.fromNcQtySelect) {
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
                    if (!this.isSerialized && this.ncData.ncQtyNc == 1) {  //JPC 4/9/16 ID#32317 per jmw if non-serialized qty of 1 then auto set new letter qtys. 
                        this.ncLineItem.lineQty = 1;
                        this.ncLineItem.defectQty = 1;
                    }
                    //this.createNCData(this.ncData);
                }
                this.getAvailableNcTypes().then(data => {
                    if (data.length == 1) {
                        $log.info('One available NC Type : ', data[0]);
                        this.ncData.ncType = data[0].ncTypeCode;
                        if (this.createFromLinked) {
                            this.createNCDataFromLinked(this.ncData);
                        } else if (this.fromNCSerial || this.fromNcQtySelect) {
                            this.createNCData(this.ncData);
                        }
                    } else {
                        $log.info('Multiple available NC Types');
                        this.ncTypeData = data;
                        this.promptForNcType();
                    }
                });

            } else {
                //mwi 6/6/2016 #31965 - populate the ncnumber based on where we have the value    
                var ncnumber = this.ncParam.ncnumber == null ? this.ipStateData.ncNumber : this.ncParam.ncnumber;
                this.getNCData({
                    "businessUnit": this.businessUnit,
                    "loginId": this.loginId,
                    "ncnumber": ncnumber,
                    "lockRecord": !this.recordIsViewOnly
                }).then(data => {
                    this.isLoaded = true;
                });
                //     }
                // });
                var self2 = this;
                $('#ncDescription').on("DOMSubtreeModified",function(){
                    if(!self2.isFirstTimeLoad){
                        self2.ncLineItem.isTextRevised = 'T';
                        self2.ncLineItem.description = $("#ncDescription").html();
                        // alert("Changed");
                    }
                    self2.isFirstTimeLoad = false;
            });
            }
        } else {
            for (var obj in $stateParams.ncCreateObj) {
                this[obj] = $stateParams.ncCreateObj[obj];
            }
            this.ncCreateService = NCCreateService;
            //mob 4/10/16 #32260: When coming back to the page again after being rerouted (such as from ncHeader or ncSerialNumbersAllocateCreat)
            // with the copy of ncCreateObj, we need to bind the events and services to the new object.  
            this.dataService = dataService;
            this.standardDispGridConfiguration = this.getStandardDispGridConfig(this.ncData.ncTypeObject.useFctryStdDsp);
           this.isFirstTimeLoad = false; 
            var self1 = this;
            $('#ncDescription').on("DOMSubtreeModified",function(){
                    if(!self1.isFirstTimeLoad){
                        self1.ncLineItem.isTextRevised = 'T';
                        self1.ncLineItem.description = $("#ncDescription").html();
                        // alert("Changed");
                    }
                    self1.isFirstTimeLoad = false;
            });
            $("#ncDescription").html(this.ncLineItem.description);
        }

        this.setupAttachBars(this.descriptionAttachSettings); //lgh: not sure why there isn't an activate() method

        //JPC 3/7/16 ID#31955 Standard Disposition setup attachment bar 
        this.setupAttachBars(this.standardDispAttachSettings);

        super.activate();
    }

    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "messageHandler") {
            super.cleanup();
            this.saveNCData();
        }
        if (eventType === "unloadHandler") {
            if (this.descriptionAttachSettings.viewingDoc) {
                this.descriptionAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                //There can be only one call to the server, so the unlock and logout will be done with the saveNCData call. 
                this.saveNCData(true);   //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event. 
                doLogout = false;
            }
        }
        return doLogout;
    }
    clickReassign() {
        $log.info('clickReassign');
        this.$state.go('app.nonconformance.ncreassign', { ncCreateObj: this });
    }

    clickShowHeader() {
        $log.info('clickShowHeader');

        this.navigateToHeader(null, this);  //this.ncData
    }

    //mob 3/29/16 #32173: Created another method just for message handlers
    saveNCData(cleanup) {
        
        if (this.currentNumber >= 0) {
            this.writeToExistingLineItem(this.ncLineItem);
        }
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        this.saveExistingNCData(this.ncData, cleanup);
        if (!cleanup) {
            this.unlockNC({
                "businessUnit": this.businessUnit,
                "loginId": this.loginId,
                "ncsn": this.ncData.ncsn
            });
        }
        this.navBack();  //JPC 3/10/16 ID#31994 
    }

    clickSave() {
        $log.info('showclickSaveHeader');
        if (this.recordIsViewOnly) {
            this.navBack(); 
        } else {
            $log.info(this.ncData.ncDateCreat);
            if (this.currentNumber >= 0) {
                this.writeToExistingLineItem(this.ncLineItem);
            }
            this.removeHeadAndBodyTagsFromHTML(this.ncData);
            this.saveExistingNCData(this.ncData)
                .then(data => {
                    this.unlockNC({
                        "businessUnit": this.businessUnit,
                        "loginId": this.loginId,
                        "ncsn": this.ncData.ncsn
                    });
                    this.navBack();  //JPC 3/10/16 ID#31994 
                });
        }
    }
    navBack() {  //JPC 3/10/16 ID#31994
        this.domain.clear();  //Clear any saved state.

        if (this.fromIP) {
            this.navigateBackToIP(this.ipStateData);
        } else if (this.fromState) {
            this.navigateBackTo(this.fromState, { ncsn: this.ncData.ncsn });
        } else {
            this.navigateToList();
        }
    }
    clickProcess() {
        $log.info('clickProcess', this.ncData, this.ncLineItem);
        this.writeToExistingLineItem(this.ncLineItem);
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        if (this.validate(this.ncData)) {
            this.saveExistingNCData(this.ncData)
                .then(data => {
                    this.ncCreateService.process(this.ncData)
                        .then(data => {
                            this.domain.clear(); //Clear any saved state.
                            if (data.ncTypeObject.activateDispositionManager == "T" && data.ncStatus == "WD") {
                                this.navigateToDispositionManager(null, data, this.fromIP, this.ipStateData, this.fromState);
                            } else {
                                this.$state.go('app.nonconformance.ncsecuritygrouploginid', { ncData: data, navToIP: this.fromIP, fromState: this.fromState, ipStateData: this.ipStateData });
                            }
                        });
                });
        }
    }

    clickAllocateDeallocate() {
        if (this.currentNumber < 0) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        $log.info('clickAllocateDeallocate');
        this.$state.go('app.nonconformance.ncserialnumbersallocatecreate', { ncCreateObj: this });
    }

    clickFirst() {
        $log.info('clickFirst');
        if (this.currentNumber <= 0) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
		this.removeHeadAndBodyTagsFromHTML(this.ncData);
        //Navigate to other letter only when saving of existing letter completes
        this.saveExistingNCData(this.ncData).then(data => {
            this.currentNumber = 0;
            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
            this.updateNCValues();            
        });
    }

    clickPrevious() {
        $log.info('clickPrevious');
        if (this.currentNumber <= 0) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
		this.removeHeadAndBodyTagsFromHTML(this.ncData);
        //Navigate to other letter only when saving of existing letter completes
        this.saveExistingNCData(this.ncData).then(data => {
            this.currentNumber--;
            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
            this.updateNCValues();          
        });
    }

    clickNext() {
        $log.info('clickNext');
        if (this.currentNumber < 0 || this.currentNumber >= 701 || this.currentNumber >= this.getNumberFromLetter(this.letterHighest)) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
		this.removeHeadAndBodyTagsFromHTML(this.ncData);
        //Navigate to other letter only when saving of existing letter completes
        this.saveExistingNCData(this.ncData).then(data => {
            this.currentNumber++;
            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
            this.updateNCValues();
        });
    }

    clickLast(isDeletingLetter) {
        $log.info('clickLast');
        if (this.currentNumber < 0 || this.currentNumber == 701 || this.currentNumber == this.getNumberFromLetter(this.letterHighest)) {
            return;
        }
        this.writeToExistingLineItem(this.ncLineItem);
		this.removeHeadAndBodyTagsFromHTML(this.ncData);
        //Navigate to other letter only when saving of existing letter completes
        this.saveExistingNCData(this.ncData).then(data => {
            this.currentNumber = this.getNumberFromLetter(this.letterHighest);
            this.ncLineItem = this.getNCLine(this.letterHighest);
            this.updateNCValues();

            //To wait for call back to delete the last letter, otherwise it will delete incorrect letter 
            if(isDeletingLetter){
                if (this.currentNumber == 0) {
                    return;
                }
                const index = this.getNCLineIndex(this.getHighestNCLine().ncLetter);
                this.ncData.ncline.splice(index, 1);
				this.removeHeadAndBodyTagsFromHTML(this.ncData);
                this.saveExistingNCData(this.ncData).then(data => {
                    this.currentNumber--;
                    this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
                    this.letterHighest = this.getHighestNCLine().ncLetter ? this.getHighestNCLine().ncLetter : '';
                    this.updateNCValues();
                });
            }         
        });
    }

    clickAdd() {
        $log.info('clickAdd');
        if (this.letterHighest === 'ZZ') {
            this.userMessage = 'You have already created the maximum number of NCLines. Please delete one and try again.';
            angular.element('#userMessage').modal('show');
            return;
        }
        if (this.currentNumber >= 0) {
            this.writeToExistingLineItem(this.ncLineItem);
        }
        this.saveExistingNCData(this.ncData).then(data => {
            //Create new letter if current letter successfully saved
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
            if (!this.isSerialized && this.ncData.ncQtyNc == 1) {  //JPC 4/9/16 ID#32317 per jmw if non-serialized qty of 1 then auto set new letter qtys. 
                this.ncLineItem.lineQty = 1;
                this.ncLineItem.defectQty = 1;
            }

            this.ncData.ncline.push(jQuery.extend(true, {}, this.ncLineItem));
            this.letterHighest = this.ncLineItem.ncLetter;
            this.updateNCValues();          
        });
    }

    clickDelete() {
        $log.info('clickDelete');
        this.clickLast(true);
    }

    clickCancel() {
        $log.info('clickCancel');
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.currentNumber));
        this.updateNCValues();
    }

    getNCData(data) {
        return this.ncCreateService.getNonConformances(data).then(data => {
            this.ncData = data;
            $log.info(`Message type received from server is : ${this.ncData.messageType}`);
            if (this.ncData.message) {
                if (this.ncData.messageType && this.ncData.messageType == "INFO") {
                    const errorMessage = "This Record has already been locked by";
                    if (this.ncData.message.substr(0, errorMessage.length) == errorMessage) {
                        $log.info(`Record Locked : ${this.ncData.message}`);
                        this.userMessage = this.ncData.message;
                        this.recordIsViewOnly = true;
                        $('#ncDescription').attr('contenteditable',!this.recordIsViewOnly);
                        angular.element('#userMessage').modal('show');
                    }
                } else if (this.ncData.messageType && this.ncData.messageType == "ERROR") {
                    this.$state.go('error', { data: this.ncData.message });
                } else {
                    //Do Nothing
                }
            }
            this.isSerialized = data.seralized;
            this.refreshViewAfterDataLoad();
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
            if (this.ncData.message) {
                this.recordIsViewOnly = true;
                $('#ncDescription').attr('contenteditable',!this.recordIsViewOnly);
                this.descriptionAttachSettings.isViewOnly = this.recordIsViewOnly;
                this.navBackMessage = this.ncData.message;
                angular.element('#navBackMessage').modal('show');
            }
            this.ncDataLoaded = true;
            this.getStandardDispGridAndData(); //JPC 3/8/16 ID#31955 Load standard dispostion data one time when the NC loads.
            this.refreshDefectCodeAndLocationAfterDataLoad();
            this.setupRedborders();  //JPC 4/10/16 ID#31953 Setup red-border validations.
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
            if (this.ncData.message) {
                this.navBackMessage = this.ncData.message;
                angular.element('#navBackMessage').modal('show');
            }
            this.refreshViewAfterDataLoad();
            this.ncDataLoaded = true;
        });
    }

    refreshDefectCodeAndLocationAfterDataLoad() {
        if (!this.fromIP) {  //Codes are already loaded in refresh method after NC generation from IP. 
            this.getDefectLocations().then(data => {
                if (data && data.length) {
                    for (let i = 0; i < data.length; i++) {
                        this.defectLocations.push(data[i]);
                    }
                }
                this.defectLocation = this.defectLocations[0];
                this.defectLocationsLoaded = true;
            });
            this.getDefectCodes().then(data => {
                if (data && data.length) {
                    for (let i = 0; i < data.length; i++) {
                        this.defectCodes.push(data[i]);
                    }
                }
                this.defectCode = angular.merge({}, this.defectCodes[0]);
                this.defectCodesLoaded = true;
            });


        }
    }

    refreshViewAfterDataLoad() {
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
        //JPC 3/8/16 ID#31955 Load standard dispostion data one time when the NC loads. 
        this.getStandardDispGridAndData();
       //this.refreshDefectCodeAndLocationAfterDataLoad();
        //JPC 4/10/16 ID#31953 Setup red-border validations. 
        this.setupRedborders();

        if (!this.objectIsEmpty(this.ncLineItem)) {
            this.currentNumber = 0;
            this.letterHighest = this.getHighestNCLine().ncLetter;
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
                //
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
                                    this.defectCode = angular.merge({}, this.defectCodes[i]);  //JPC 3/8/16 ID#31954 deep copy so the Defect Code list doesn't get altered.
                                }
                                i++;
                            }
                            if (!found) {
                                this.defectCode = angular.merge({}, this.defectCodes[0]);  //JPC 3/8/16 ID#31954 deep copy so the Defect Code list doesn't get altered.
                            }
                        }
                    }
                    this.defectCodesLoaded = true;
                    $("#ncDescription").html(this.ncLineItem.description);
                    this.descriptionAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
                });
                //
            });
        }
    }

    saveDescriptionAttach(attachmentGrp) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.writeToExistingLineItem(this.ncLineItem);
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        this.saveExistingNCData(this.ncData);
    }

    saveExistingNCData(data, cleanup) {
        $log.info('saveExistingNCData: beginning', data);
        return this.ncCreateService.saveExistingNonConformance(data, cleanup)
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
        
        let defectLocParam = this.defectLocation.defectLocation;
        if (angular.isUndefined(defectLocParam) && angular.isDefined(this.ncLineItem) && angular.isDefined(this.ncLineItem.defectLocation) ) {
            defectLocParam = this.ncLineItem.defectLocation.defectLocation;
        }

        $log.info("DEFECT LOCATION", defectLocParam);

        const ncRequestDTO = {
            "typeCode":this.ncData.ncType,
            "useDefToTypRel": (angular.isUndefined(this.ncData.ncTypeObject) ? "" :this.ncData.ncTypeObject.useDefToTypRel),
            "defectLocation":defectLocParam,
            "useDefectLocRel":(angular.isUndefined(this.ncData.ncTypeObject) ? "" :this.ncData.ncTypeObject.useDefectLocRel),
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
            ncLineItem.description = $("#ncDescription").html();
            this.ncData.ncline[index] = jQuery.extend(true, {}, ncLineItem);
        }
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateNCValues() {
        if (this.isSerialized) {
            this.ncLineItem.lineQty = this.getNCLine(this.getLetterFromNumber(this.currentNumber)).serials.length;
        } else {
            this.ncLineItem.lineQty = this.getNCLine(this.getLetterFromNumber(this.currentNumber)).lineQty;
        }
        if (this.defectCodes) {
            for (let i = 0; i < this.defectCodes.length; i++) {
                if (this.defectCodes[i].defectCodes == this.ncLineItem.defectCode) {
                    this.defectCode = angular.merge({}, this.defectCodes[i]);  //JPC 3/8/16 ID#31954 deep copy so the Defect Code list doesn't get altered.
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
        this.descriptionAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        $("#ncDescription").html(this.ncLineItem.description);
    }

    validate(data) {
        let message = '';
        //JPC 4/10/16 ID#31953 reset validation state. 
        for (var obj in this.validations) {
            this.validations[obj].invalid = false;
            this.validations[obj].tooltip = ""
        };
        for (let i = 0; i < data.serialMaster.length; i++) {
            let found = false;
            for (let x = 0; x < data.serialCreate.length && !found; x++) {
                if (data.serialMaster[i].serialNumber == data.serialCreate[x].serialNumber) {
                    found = true;
                }
            }
            if (!found) {
                message = message.concat(`You have not allocated ${data.serialMaster[i].serialNumber} to a letter yet.\n`);
                this.validations.allocateDeallocate.invalid = true;
                this.validations.allocateDeallocate.tooltip = "Please allocate remaining serial numbers to a Letter.";
                this.focusId = "allocateDeallocate";
            }
        }
        let sumLineQty = 0;
        for (let i = 0; i < data.ncline.length; i++) {
            sumLineQty += data.ncline[i].lineQty;
            if (this.validations.defectCode.required && !data.ncline[i].defectCode) {
                message = message.concat(`Defect code is blank for letter ${data.ncline[i].ncLetter}\n`);
                this.validations.defectCode.invalid = true;
                this.validations.defectCode.tooltip = "Enter a Defect Code.";
                this.focusId = "defectCode";
            }
            //JPC 4/9/16 ID#31953 only validate defect location based on nctype param. 
            if (this.validations.defectLocation.required && !data.ncline[i].defectLocation) {
                message = message.concat(`Defect location is blank for letter ${data.ncline[i].ncLetter}\n`);
                this.validations.defectLocation.invalid = true;
                this.validations.defectLocation.tooltip = "Enter a Defect Location.";
                this.focusId = "defectLocation";
            }
            if (this.ncData.ncTypeObject.mustEnterNonconformDesc === "P" && !data.ncline[i].description) {
                message = message.concat(`Nonconformance description is blank for letter ${data.ncline[i].ncLetter}\n`);
                this.validations.ncDescription.invalid = true;
                this.validations.ncDescription.tooltip = "Enter a nonconformance description.";
                this.focusId = "ncDescription";
            }
            if (this.isSerialized && data.ncline[i].serials.length < 1) {
                message = message.concat(`You have not allocated any serials for letter ${data.ncline[i].ncLetter}\n`);
                this.validations.allocateDeallocate.invalid = true;
                this.validations.allocateDeallocate.tooltip = "Please allocate a serial number to this Letter.";
                this.focusId = "allocateDeallocate";
            }
            if (this.validations.defectQty.required && (data.ncline[i].defectQty < data.ncline[i].lineQty)) {
                message = message.concat(`Defect Quantity must be greater than or equal to Quantity for letter ${data.ncline[i].ncLetter}\n`);
                this.validations.defectQty.invalid = true;
                this.validations.defectQty.tooltip = "Enter a Defect Quantity.";
                this.focusId = "defectQty";
            }
            if (!this.isSerialized) {
                if (data.ncline[i].lineQty <= 0) {
                    message = message.concat(`Quantity must be greater than zero for letter ${data.ncline[i].ncLetter}\n`);
                    this.validations.lineQty.invalid = true;
                    this.validations.lineQty.tooltip = "Enter a Quantity.";
                    this.focusId = "lineQty";
                }
                if (data.ncline[i].lineQty > this.ncData.ncQtyNc) {
                    message = message.concat(`Quantity must be equal to or less than the quantity Nonconforming (${data.ncQtyNc}) for letter ${data.ncline[i].ncLetter}\n`);
                    this.validations.lineQty.invalid = true;
                    this.validations.lineQty.tooltip = "Enter a Quantity.";
                    this.focusId = "lineQty";
                }
            }
        }
        if (sumLineQty < this.ncData.ncQtyNc) {
            message = message.concat(`The Sum Quantity of all the lettered line items (Item A, Item B, etc.) must be greater than or equal to the Quantity Nonconforming.\n`);
            this.validations.lineQty.invalid = true;
            this.validations.lineQty.tooltip = "Enter a Quantity.";
            this.focusId = "lineQty";
        }

        if (message != '') {
            this.userMessage = message;
            angular.element('#userMessage').modal('show');
        }
        return message == '';
    }
    clickHideMessage() {
        angular.element('#userMessage').modal('hide');
        if (this.focusId) { //JPC 4/10/16 ID#31953 set focus for validation.        
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }
    //mob 3/31/16 #32187
    clickNavBackMessage() {
        angular.element('#navBackMessage').modal('hide');
        setTimeout(() => {
            this.navBack();
        }, 400);
    }
    //JPC 3/7/16 ID#31955 Setup standard disp grid
    getStandardDispGridConfig(useFctryStdDsp) {
        let useFactoryCode = useFctryStdDsp === 'T';
        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.standardDispData'
            },
            columns: [
                {
                    alignment: "center",
                    allowEditing: false,
                    caption: 'Factory Code',
                    dataField: 'factoryCode',
                    visible: useFactoryCode
                }, {
                    alignment: "center",
                    allowEditing: false,
                    caption: 'Description',
                    dataField: 'shortDesc'
                }, {
                    alignment: "center",
                    allowEditing: false,
                    caption: 'Business Unit',
                    dataField: 'businessUnit'
                }],
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
            paging: { pageSize: 3 },
            wordWrapEnabled: true,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncstandarddispgrid');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncstandarddispgrid', e);
                }
            },
            onSelectionChanged: (e) => {
                if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                    this.getStandardDispMemo(e.selectedRowsData[0]);
                }
            }
        };
        return gridConfig;
    }
    //JPC 3/7/16 ID#31955 get standard disp memo on row change in the modal
    getStandardDispMemo(selectedRowData) {
        $log.info('ncCreateController::getIpStandardDispMemo()', angular.toJson(selectedRowData));

        this.ncCreateService.getStandardDispMemo(selectedRowData).then(data => {
            this.standardDispModalValue = (data.text ? data.text : '');
        });

        this.standardDispAttachSettings.attachmentGrp = selectedRowData.attachmentGrp ? selectedRowData.attachmentGrp : 0;
    }
    //JPC 3/7/16 ID#31955  Append standard disp text and attachments to the NC
    appendStandardDispModalValue() {
        $log.info('this.ncLineItem.description 1 : ---> ' +this.ncLineItem.description);
        this.ncLineItem.description = (this.ncLineItem.description ? this.ncLineItem.description : ''); 
        $log.info('this.ncLineItem.description 2 : --->' +this.ncLineItem.description);
        let stdDispTxt = (this.standardDispModalValue ? this.standardDispModalValue : '');
        if (stdDispTxt.length > 0){
            stdDispTxt = '<pre>' + stdDispTxt + '</pre>';
        }
        $log.info('stdDispTxt : --->' +stdDispTxt);
        if (this.ncLineItem.description.length > 0){
            this.ncLineItem.description = (this.ncLineItem.description + '\n' + stdDispTxt);
        } else {
            this.ncLineItem.description = stdDispTxt;
        }
        $log.info('this.ncLineItem.description 3 - --->' +this.ncLineItem.description);
        // if(this.isRowUpdated === false){
        //     this.isRowUpdated = (this.initialRemarks != this.resultRemarks)
        // };
        // $("#ncDescription").html(this.ncLineItem.description);
        $("#ncDescription").html(this.ncLineItem.description);
        if (this.standardDispAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.descriptionAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.descriptionAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.descriptionAttachSettings.attachmentGrp;

            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.saveDescriptionAttach(result.data);
                    this.descriptionAttachSettings.attachmentGrp = result.data;
                });
        }
    }
    //JPC 3/7/16 ID#31955 when the user presses cancel on the standard disp modal
    clearStandardDispModalValue() {
        this.standardDispModalValue = null;
    }
    //JPC 3/7/16 ID#31955 called by activate to get the standard disp data one time.    
    getStandardDispGridAndData() {
        $log.info('ncCreateController::getStandardDispGridAndData()');
        $log.info('ncTypeObject.useFctryStdDsp & ncFactoryCode: ', this.ncData.ncTypeObject.useFctryStdDsp, this.ncData.ncFactoryCode);
        return this.ncCreateService.getStandardDispData(this.ncData.ncTypeObject.useFctryStdDsp === 'T', this.ncData.ncFactoryCode).then(data => {
            $log.info('getStandardDispData():', data);
            if (angular.isObject(data.standardDisp)) {
                this.standardDispData = data.standardDisp;
                this.standardDispGridConfiguration = this.getStandardDispGridConfig(this.ncData.ncTypeObject.useFctryStdDsp);
            }
        });
    }
    //JPC 3/8/16 ID#31954 lookup Defect Code description
    updateDefectCodeFromSelect() {
        $log.info("defect code", this.defectCode.defectCodes);
        let defectDesc = "";
        for (let i = 0; i < this.defectCodes.length; i++) {
            if (this.defectCodes[i].defectCodes === this.defectCode.defectCodes) {
                defectDesc = this.defectCodes[i].defLongDesc;
                break;
            }
        }
        this.defectCode.defLongDesc = defectDesc;
    }

    updateDefectCodeFromLocationSelect() {
        $log.info("Defect location is changed");
        
        if (this.defectLocation.defectLocation != '' &&
            angular.isDefined(this.ncData.ncTypeObject) && 
            this.ncData.ncTypeObject.useDefectLocRel === 'T') {
            
            $log.info("Defect location is changed, Use defect code parameter is ON and hence updating defect codes");
            this.defectCode = {};
            this.defectCodes = [{ "defectCodes": '', "defLongDesc": '' }];
            this.getDefectCodes().then(data => {
                if (data && data.length) {
                    for (let i = 0; i < data.length; i++) {
                        this.defectCodes.push(data[i]);
                    }
                }
                this.defectCode = angular.merge({}, this.defectCodes[0]);
                this.defectCodesLoaded = true;
            });
        }
    }
    //JPC 4/10/16 ID#31953 set red-borders on required fields using types/setup parameters and business rules. 
    setupRedborders() {
        let canEdit = !this.recordIsViewOnly;

        this.validations.lineQty.required = !this.isSerialized && canEdit;

        this.validations.defectQty.required = this.ncData.ncTypeObject.forceDefectQty === "T" && canEdit;

        let r = this.ncData.ncTypeObject.fillDefNew === "T";
        this.validations.defectCode.required = r && canEdit;

        r = this.ncData.ncTypeObject.defLocValidate === "V" || this.ncData.ncTypeObject.defLocValidate === "L";
        this.validations.defectLocation.required = r && canEdit;

        r = this.ncData.ncTypeObject.mustEnterNonconformDesc != "N";
        this.validations.ncDescription.requried = r && canEdit;

        this.validations.referenceDesignator.required = this.ncData.ncTypeObject.forceReferenceDesig === "T" && canEdit;

        this.validations.allocateDeallocate.required = this.isSerialized && canEdit && this.ncSerial.length > 1;
    }
    getAvailableNcTypes() {
        const ncRequestDTO = {
            "businessUnit": this.businessUnit,
            "ncQty": this.NumberOfSerials,
            "allowDenyMap": this.hostData.allowDenyMap
        };
        return this.ncCreateService.getAvailableNcTypes(ncRequestDTO);
    }
    renderNcTypeSelectGrid() {

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.ncTypeData'
            },
            columns: this.ncCreateService.getNcTypeSelectColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
            paging: { pageSize: 5 },
            wordWrapEnabled: true,
            selection: { mode: 'single' }
        };
        return gridConfig;
    }
    promptForNcType() {
        $log.info('NcCreateController::promptForNcType()');

        this.ncTypeSelectGridConfiguration = this.renderNcTypeSelectGrid();
        setTimeout(() => {
            $("#NcTypeSelectGridContainer").dxDataGrid('instance').selectRowsByIndexes(0);
        }, 250);
        angular.element('#NcTypeSelect').modal('show');
    }
    ncTypeSelectOKClick() {
        let rows = $('#NcTypeSelectGridContainer').dxDataGrid('instance').getSelectedRowsData();
        let currentRow = rows[0];
        this.ncData.ncType = currentRow.ncTypeCode;
        if (this.fromTestInspectCreate) {
            // Use this ro remove a partial modal window blocking the ability to edit the ncCreate page.
            $('.modal-backdrop').remove();
        }
        if (this.createFromLinked) {
            this.createNCDataFromLinked(this.ncData);
        } else if (this.fromNCSerial || this.fromNcQtySelect) {
            this.createNCData(this.ncData);
        }
        var self = this;
         $('#ncDescription').on("DOMSubtreeModified",function(){
                if(!self.isFirstTimeLoad){
                    self.ncLineItem.isTextRevised = 'T';
                    self.ncLineItem.description = $("#ncDescription").html();
                    // alert("Changed");
                }
                self.isFirstTimeLoad = false;
        });
        
    }

    ncTypeSelectCancelClick() {
        $log.info("createNcTypeSelectCancelClick");
        angular.element('#NcTypeSelect').modal('hide');
        setTimeout(() => {
            this.navBack();
        }, 250);
    }

    removeHeadAndBodyTagsFromHTML(ncData) {
        let noOfNCLines = ncData.ncline.length;
        $log.info('About to remove HTML tags from NCData with nc lines :' + noOfNCLines);
        for(let i = 0; i<noOfNCLines;i++){
            let htmlText = ncData.ncline[i].description;
            $log.info('Original text :' +htmlText);
            let wrapped = $("<div>" + htmlText + "</div>");
            wrapped.find("meta").remove();
            wrapped.find("title").remove();
            ncData.ncline[i].description = wrapped.html();
            $log.info('Modified text with Head and Body removed :' +ncData.ncline[i].description);
        }
        $log.info('Done removing HTML tags from NCData with nc lines');
    }
    
}

export default NcCreateController;
