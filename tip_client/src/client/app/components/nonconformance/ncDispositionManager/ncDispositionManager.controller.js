'use strict';
import $log from '../../../../hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
import NonconformanceGetRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceGetRequestDTO';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NcDispositionManagerSaveRequestDto from '../../../common/dataservice/dataTransferObject/ncDispositionManagerSaveRequestDto';

class NcDispositionManagerController extends NonConformanceController {
    constructor($state, $stateParams, NCDispositionManagerService, dataService, $q, $scope) {
        super('ncDispositionManager', dataService, $state, $q, $scope);

        this.ncDescriptionAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.actionNeededAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.actionTakenAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.addLetterNcDescriptionAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.actionNeededAuditAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.actionTakenAuditAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.$state = $state;
        this.isNcClosureButtonVisible = false;
        this.ncDispositionManagerService = NCDispositionManagerService;
        this.gridConfiguration = null;
        this.gridConfigurationAuditTrail = null;

        this.user = dataService.getUser();
        this.userData = this.user.getUserData();
        this.ncData = {};

        this.dispositionCode = null;
        this.dispositionCodes = [];

        this.ncDispositionManagerData = {};

        this.isRowUpdated = false;

        this.recordIsViewOnly = $stateParams.readOnly;  //default is false
        this.ipStateData = $stateParams.ipStateData;
        this.fromIP = $stateParams.linkFromIP;
        this.fromState = $stateParams.fromState;  //If fromState is null then it DispMan will nav back to ncList.
        this.defectCode = {};
        this.defectCodes = [{ "defectCodes": '', "defLongDesc": '' }];

        // this.isFirstTimeLoad = true;
        // var self = this;
        // $('#ncDescriptionMemo').on("DOMSubtreeModified",function(){
        //     if(!self.isFirstTimeLoad){
        //         // self.isRowUpdated = true;
        //         // alert("Changed");
        //     }
        //     self.isFirstTimeLoad = false;
        // });
        if ($state.previousState.name == 'app.nonconformance.ncclosure') {
            this.recordIsViewOnly = true;
            this.isNcClosureButtonVisible = true;
        }
        if ($state.params.nonconformanceListDto) {
            this.ncParam = $stateParams.nonconformanceListDto;
            $log.info("this.ncParams", this.ncParam);
            this.ncnumber = this.ncParam.ncnumber || '';
            this.ncStatus = this.ncParam.ncStatus;
            this.ncsn = this.ncParam.ncsn || 0;
            this.serialNumber = this.ncParam.sn;
            var nonconformanceGetRequestDto = new NonconformanceGetRequestDto();

            nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
            nonconformanceGetRequestDto.loginId = this.userData.loginId;
            nonconformanceGetRequestDto.ncsn = this.ncsn;
            nonconformanceGetRequestDto.ncnumber = this.ncnumber;
            this.getNCData({
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId,
                ncnumber: this.ncnumber,
                lockRecord: !this.recordIsViewOnly  //don't lock if we are in view only mode.
            }).then(data => {
                this.isLoaded = true;
                this.getDefectCodes();
                this.getDispositionManagerData(nonconformanceGetRequestDto);
                this.getDispositionCodes(this.ncData.ncTypeObject.useDisToTypRel).then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.dispositionCodes.push(data[i]);
                        }
                    }
                });
            });
        }
        if ($state.params.ncData) {
            this.ncData = $stateParams.ncData;
            this.ncnumber = this.ncData.ncnumber;
            this.ncStatus = this.ncData.ncStatus;
            this.ncsn = this.ncData.ncsn;
            this.serialNumber = this.ncData.serialMaster[0].serialNumber;
            var nonconformanceGetRequestDto = new NonconformanceGetRequestDto();

            nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
            nonconformanceGetRequestDto.loginId = this.userData.loginId;
            nonconformanceGetRequestDto.ncsn = this.ncsn;
            this.getDefectCodes();
            this.getDispositionManagerData(nonconformanceGetRequestDto);
            this.getDispositionCodes(this.ncData.ncTypeObject.useDisToTypRel).then(data => {
                if (data && data.length) {
                    for (let i = 0; i < data.length; i++) {
                        this.dispositionCodes.push(data[i]);
                    }
                }
            });
        }

        if (!this.ncParam && !this.ncData) {
            $log.error("ncList and ncData are missing from the state params. Can't load page");
            this.navigateToList();
        }

        this.ncDescriptionMemoIsReadOnly = true;
        $('#ncDescriptionMemo').attr('contenteditable',!this.ncDescriptionMemoIsReadOnly);
        this.actionNeededMemoIsReadOnly = true;
        this.actionTakenMemoIsReadOnly = true;
        this.dispositionManagerIsIncomplete = true;

        this.taskCodeMessage = "Selection Sets Flags on Grid";

        this.setAttachmentBars = () => {
            $log.info('setAttachmentBars');
            this.setupAttachBars(this.ncDescriptionAttachSettings);
            this.setupAttachBars(this.actionNeededAttachSettings);
            this.setupAttachBars(this.actionTakenAttachSettings);
            this.setupAttachBars(this.addLetterNcDescriptionAttachSettings);
            this.setupAttachBars(this.actionNeededAuditAttachSettings);
            this.setupAttachBars(this.actionTakenAuditAttachSettings);
        }

        super.activate();
    }
    cleanup(eventType) {  //JPC 5/27/16 ID#32765 IFrame_Close and window body unload handlers, handle close & logout
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (eventType === "stateChange") {
            super.cleanup();
            $log.info("goingtostate=", super.getGoingToState());
            if (super.checkStates() && super.getGoingToState() != "app.nonconformance.nclist") {
                this.saveAndUnlock();
            }

            doLogout = false;
        }
        if (eventType === "messageHandler") {
            super.cleanup();
            this.saveAndUnlock();
        }
        if (eventType === "unloadHandler") {
            if (this.ncDescriptionAttachSettings.viewingDoc || this.actionNeededAttachSettings.viewingDoc || this.actionTakenAttachSettings.viewingDoc) {
                this.ncDescriptionAttachSettings.viewingDoc = false;
                this.actionNeededAttachSettings.viewingDoc = false;
                this.actionTakenAttachSettings.viewingDoc = false;
                doLogout = false;
            }
            else {
                super.cleanup();
                //There can be only one call to the server, so the unlock and logout will be done with the saveNCData call. 
                this.saveAndUnlock(true);   //Force the call to be a synchronous call to server to workaround the page closing.  Used on onbeforeUnload event. 
                doLogout = false;
            }
        }
        return doLogout;
    }

    clickHideError() {
        angular.element('#errorMess').modal('hide');
    }

    navigateBackToNcClosure() {
        this.navigateToClosure(this.$state.params.nonconformanceListDto, null);
    }

    getNCData(data) {
        return this.ncDispositionManagerService.getNonConformances(data).then(data => {
            this.ncData = data;
            $log.info(`Message type received from server is : ${this.ncData.messageType}`);
            if (this.ncData.message) {
                if (this.ncData.messageType && this.ncData.messageType == "INFO") {
                    const errorMessage = "This Record has already been locked by";
                    if (this.ncData.message.substr(0, errorMessage.length) == errorMessage) {
                        $log.info(`Record Locked : ${this.ncData.message}`);
                        this.userMessage = this.ncData.message;
                        this.recordIsViewOnly = true;
                        angular.element('#userMessage').modal('show');
                    }
                } else if (this.ncData.messageType && this.ncData.messageType == "ERROR") {
                    this.$state.go('error', { data: this.ncData.message });
                } else {
                    //Do Nothing
                }
            }
            this.isSerialized = data.seralized;
            this.ncDataLoaded = true;
        });
    }

    getDispositionManagerData(nonconformanceGetRequestDto) {
        this.ncDispositionManagerService.getDispositionManagerData(nonconformanceGetRequestDto).then(response => {
            if (response.message) {
                this.userMessage = response.message;
                angular.element('#userMessage').modal('show');
            }

            this.ncDispositionManagerData = response;
            this.setProcessButton();

            this.gridConfiguration = this.renderDispositionManagerGrid();
            this.gridConfigurationAuditTrail = this.renderDispositionManagerAuditGrid();
            this.setAttachmentBars();

            var request = new NonconformanceGetRequestDto();
            request.ncsn = response.ncsn;
            request.ncnumber = response.ncnumber;
            request.loginId = this.userData.loginId;
            request.businessUnit = this.userData.businessUnit;

            if (this.recordIsViewOnly) {
                this.ncDescriptionAttachSettings.isViewOnly = true;
                this.actionNeededAttachSettings.isViewOnly = true;
                this.actionTakenAttachSettings.isViewOnly = true;
            }
        });
    }

    getNcLetterData(ncLineData) {
        return ncLineData.ncLetter === this.dispositionManagerData.ncLetter;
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

    getNumberFromLetter(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getLetterOrd(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) * 100) + letter.charCodeAt(1);
        } else {
            return letter.charCodeAt(0);
        }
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


    getDefectCodes() {
        $log.info("this.ncLineItem.defectLocation", (angular.isUndefined(this.ncLineItem) ? "UNDEFINED" : this.ncLineItem.defectLocation));
        const ncRequestDTO = {
            "typeCode": this.ncData.ncType,
            "useDefToTypRel": (angular.isUndefined(this.ncData.ncTypeObject) ? "" : this.ncData.ncTypeObject.useDefToTypRel),
            "defectLocation": (angular.isUndefined(this.ncLineItem) ? "" : this.ncLineItem.defectLocation),
            "useDefectLocRel": (angular.isUndefined(this.ncData.ncTypeObject) ? "" : this.ncData.ncTypeObject.useDefectLocRel),
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId
        };
        return this.ncDispositionManagerService.getDefectCodes(ncRequestDTO).then(data => {
            if (data && data.length) {
                for (let i = 0; i < data.length; i++) {
                    this.defectCodes.push(data[i]);
                }
            }
            this.defectCode = angular.merge({}, this.defectCodes[0]);
        });

    }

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

    getDispositionCodes(useDisToTypRel) {
        const ncRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "useRelation": useDisToTypRel,
            "typeCode": this.ncData.ncType
        };
        return this.ncDispositionManagerService.getDispositionCodes(ncRequestDTO);
    }

    addLetterButtonClick() {
        this.addLetterNcDescriptionAttachSettings.attachmentGrp = 0;
        this.defectCode = angular.merge({}, this.defectCodes[0]);
        this.defectQty = 0;
        this.addLetterNcDescription = null;
        this.letterHighest = this.getHighestNCLine().ncLetter;
        this.currentNumber = this.currentNumber != -1 ? this.getNumberFromLetter(this.letterHighest) + 1 : 0;
        this.tempHighestLetter = this.getLetterFromNumber(this.currentNumber);
    }

    addLetterOkClick() {
        this.ncLineItem =
            {
                "ncsn": 0,
                "ncLetter": this.tempHighestLetter,
                "revision": 0,
                "businessUnit": this.userData.businessUnit,
                "defectCode": this.defectCode.defectCodes,
                "loginid": this.userData.loginId,
                "defectQty": this.defectQty,
                "description": this.addLetterNcDescription,
                "nclineMtsn": 0,
                "attachmentGrp": this.addLetterNcDescriptionAttachSettings.attachmentGrp,
                "dispPn": null,
                "dispPnSn": null,
                "modLinkFrom": '',
                "defectLocation": '',
                "modLinkSN": 0,
                "referenceDesignator": '',
                "serials": [],
                "isTextRevised": 'F',
                "lineQty": 1
            };
        this.ncLineItem.serials.push(this.serialNumber);

        this.ncData.serialCreate.push(
            {
                "ncsn": 1,
                "ncLetter": this.tempHighestLetter,
                "ncTransactSN": 0,
                "businessUnit": this.userData.businessUnit,
                "quantity": 1,
                "serialNumber": this.serialNumber
            });

        this.ncData.ncline.push(jQuery.extend(true, {}, this.ncLineItem));
        this.letterHighest = this.ncLineItem.ncLetter;
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        this.saveExistingNCData(this.ncData, false);

        const dispositionSaveRequest = new NcDispositionManagerSaveRequestDto();
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.tempHighestLetter;
        dispositionSaveRequest.ncLine = this.tempHighestLetter;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.revision = 0;
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        this.insertDispositionManagerData(dispositionSaveRequest);

    }

    saveExistingNCData(data, cleanup) {
        $log.info('saveExistingNCData: beginning', data);
        if (cleanup) {
            return this.ncDispositionManagerService.saveExistingNonConformance(data, cleanup);
        } else {
            return this.ncDispositionManagerService.saveExistingNonConformance(data, cleanup)
                .then(data => {
                    $log.info('saveExistingNCData: end', data);
                    return this.ncData = data;
                },error => {});
        }
    }

    addDispositionButtonClick() {
        this.ncLetters = [];
        this.ncData.ncline.forEach(c => {
            this.ncLetters.push(c);
        });
        this.ncLetter = angular.merge({}, this.ncLetters[0]).ncLetter;
        this.updateNcLineFromSelect();
        this.taskCode = "A";
    }

    addDisposition() {
        this.ncDispositionData =
            {
                "ncsn": this.ncData.ncsn,
                "ncLetter": this.ncLetter,
                "lineNumber": this.ncLetterLine,
                "businessUnit": this.userData.businessUnit,
                "disposition": this.ncData.ncTypeObject.dfltDispMngDispCode,
                "ncTransactSn": this.ncData.serialMaster[0].transactSn,
                "whoModified": this.userData.loginId,
                "ncLetterOrd": this.getLetterOrd(this.ncLetter)
            };

        this.ncDispositionManagerService.insertDisposition(this.ncDispositionData);

        const dispositionSaveRequest = new NcDispositionManagerSaveRequestDto();
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.ncLetter;
        dispositionSaveRequest.ncLine = this.ncLetter + this.ncLetterLine;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        dispositionSaveRequest.lineNumber = this.ncLetterLine;
        dispositionSaveRequest.taskCode = this.taskCode;
        dispositionSaveRequest.disposition = this.ncData.ncTypeObject.dfltDispMngDispCode;
        if (this.ncLetterLine == 1) {
            dispositionSaveRequest.revision = 1;
            this.updateDispositionLine(dispositionSaveRequest);
        } else {
            dispositionSaveRequest.revision = 0;
            this.insertDispositionManagerData(dispositionSaveRequest);
        }
    }

    updateNcLineFromSelect() {
        this.ncLetterLine = 0;
        this.ncDispositionManagerData.forEach(c => {
            if ((c.ncLetter == this.ncLetter) && (c.lineNumber != null) && (c.lineNumber > this.ncLetterLine)) {
                this.ncLetterLine = c.lineNumber;
            }
        });
        this.ncLetterLine = this.ncLetterLine + 1;
    }

    updateDispositionCodeFromSelect() {
        this.isRowUpdated = true;
    }

    insertDispositionManagerData(dto) {
        return this.ncDispositionManagerService.insertDispositionManagerData(dto)
            .then(data => {
                this.ncDispositionManagerData = data;
                this.setProcessButton();
            })
    }

    updateDispositionLine(dto) {
        return this.ncDispositionManagerService.updateDispositionLine(dto)
            .then(data => {
                this.ncDispositionManagerData = data;
                this.setProcessButton();
            })
    }

    getDescriptionSettings(ncLetter) {
        this.descriptionMtsn = 0;
        this.descriptionAttachGrp = 0;
        this.ncData.ncline.forEach(c => {
            if (c.ncLetter === ncLetter) {
                this.descriptionMtsn = c.nclineMtsn;
                this.descriptionAttachGrp = c.attachmentGrp;
            }
        });
    }

    renderDispositionManagerGrid() {

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.ncDispositionManagerData'
            },
            columns: this.ncDispositionManagerService.getNcDispositionManagerColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: true
            },
            paging: { pageSize: 8 },
            wordWrapEnabled: true,
            height: 350,
            selection: { mode: 'single' },
            onSelectionChanged: this.onSelectionChanged,
            onEditingStart: (e) => {
                this.editingStart(e);
            },
            onCellPrepared: this.onCellPrepared,
            onRowUpdated: this.rowUpdated,
            onCellClick: this.onCellClick,
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncdispositionmanager');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncdispositionmanager', e);
                }
            },
            onContentReady: this.onContentReady
        };
        return gridConfig;
    }

    setMemoEditStatus(data) {
        this.ncDescriptionMemoIsReadOnly = data.ncLine.length != 1 || this.recordIsViewOnly;
        $('#ncDescriptionMemo').attr('contenteditable',!this.ncDescriptionMemoIsReadOnly);
        this.ncDescriptionAttachSettings.isViewOnly = this.ncDescriptionMemoIsReadOnly;
        this.actionNeededMemoIsReadOnly =
            this.recordIsViewOnly ||
            (data.ncLine.length == 1) ||
            (data.taskCode == "A" && data.actionCompleteBool) ||
            (data.taskCode == "I" && data.inspectionCompleteBool) ||
            (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool);
        this.actionNeededAttachSettings.isViewOnly = this.actionNeededMemoIsReadOnly;
        this.actionTakenMemoIsReadOnly = this.actionNeededMemoIsReadOnly;
        this.actionTakenAttachSettings.isViewOnly = this.actionTakenMemoIsReadOnly;
    }

    updateMemoFields(data) {
        this.setMemoEditStatus(data);
        //Action Needed Memo
        const actionNeededMemoRequest = new MemoRequestDto();
        actionNeededMemoRequest.rStatus = 'A';
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemo(actionNeededMemoRequest)
            .then(result => {
                this.actionNeededMemo = this.originalActionNeededMemo = result.data.text;
                $log.info('actionNeededMemo', [actionNeededMemoRequest, result]);
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        const actionTakenMemoRequest = new MemoRequestDto();
        actionTakenMemoRequest.rStatus = 'A';
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemo(actionTakenMemoRequest)
            .then(result => {
                this.actionTakenMemo = this.originalActionTakenMemo = result.data.text;
                $log.info('actionTakenMemo', [actionTakenMemoRequest, result]);
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;

        //Nc Description Memo
        this.getDescriptionSettings(data.ncLetter);
        const ncDescriptionMemoRequest = new MemoRequestDto();
        ncDescriptionMemoRequest.rStatus = 'A';
        ncDescriptionMemoRequest.mtsn = this.descriptionMtsn || 0;
        ncDescriptionMemoRequest.moduleType = 'NC';
        ncDescriptionMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemo(ncDescriptionMemoRequest)
            .then(result => {
                let htmlText = this.stripMetaTitleTag(result.data.memoHtml);
                this.ncDescription = this.originalncDescriptionMemo = htmlText;
                $("#ncDescriptionMemo").html(this.ncDescription);
                $log.info('ncDescriptionMemo', [ncDescriptionMemoRequest, result]);
            });
        this.ncDescriptionAttachSettings.attachmentGrp = this.descriptionAttachGrp;

    };

    onSelectionChanged(e) {
        $log.info('NcDispositionManager::onSelectionChanged e', e);
        this.selectedDisposition = e.selectedRowsData[0];
        this.vm.ncDescription = $("#ncDescriptionMemo").html();
        if(this.vm.originalncDescriptionMemo !== this.vm.ncDescription){
                this.vm.isRowUpdated = true;
        }
        $("#gridContainer").dxDataGrid('instance').saveEditData().then(()=> {
            $log.info('onSelectionChanged: selected data', this.selectedDisposition);
            if (e.currentDeselectedRowKeys.length > 0 && e.currentSelectedRowKeys.length > 0 && this.vm.isRowUpdated == true && !this.skipRowSaving) {
                const deselectedRow = e.currentDeselectedRowKeys[0];
                const deselectedRowIndex = $("#gridContainer").dxDataGrid("instance").getRowIndexByKey(deselectedRow);
                $log.info('onSelectionChanged away from: ', e.currentDeselectedRowKeys);
                if (deselectedRow.ncLine.length == 1) {
                    this.vm.saveNcLine(deselectedRow).then(data => {
                        if(data){
                            this.vm.updateView(this);
                            this.vm.isRowUpdated = false;
                        }else{
                            this.skipRowSaving = true;
                            $("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([deselectedRowIndex]);
                            // this.skipRowSaving = true;
                        }
                    });
                } else {
                    this.vm.saveData(deselectedRow).then(data => {
                        if(data){
                            this.vm.updateView(this);
                            this.vm.isRowUpdated = false;
                        }else{
                            this.skipRowSaving = true;
                            $("#gridContainer").dxDataGrid('instance').selectRowsByIndexes([deselectedRowIndex]);
                            // this.skipRowSaving = true;
                        }
                    });
                }
            } else {
                this.skipRowSaving = false;
                this.vm.updateView(this);
            }
        });
        
    }

    updateView(self) {
        const data = self.selectedDisposition;
        if (data) {
            self.vm.updateMemoFields(data);
            self.vm.dispositionCode = data.disposition;
            self.vm.disableDisposition = ((data.ncLine.length == 1) ||
                (data.taskCode == "A" && data.actionCompleteBool) ||
                (data.taskCode == "I" && data.inspectionCompleteBool) ||
                (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool));
        }
        
    }

    onCellPrepared(e) {
        if (e.rowType == "data") {
            if (e.column.dataField === 'inspectionCompleteBool') {
                if (e.data.inspectionCompleteIsEditable) {
                    e.cellElement.addClass('ge-blue-background');
                } else {
                    e.cellElement.empty();
                }
            }
            if (e.column.dataField === 'actionCompleteBool') {
                if (e.data.actionCompleteIsEditable) {
                    e.cellElement.addClass('ge-blue-background');
                } else {
                    e.cellElement.empty();
                }
            }
        }
    }

    editingStart(e) {
        e.cancel = true;
        console.log("Editing Start ", e);
        if (this.currentRowIsReadOnly) {
            e.cancel = true;
        } else {
            if (this.ncStatus === 'WD' && !this.recordIsViewOnly) {
                if (e.column.dataField === 'inspectionCompleteBool' && e.data.inspectionCompleteIsEditable && (this.ncData.ncPwadminObject.allowMarkDispInspectComp === 'T')) {
                    e.cancel = false;
                }
                if (e.column.dataField === 'actionCompleteBool' && e.data.actionCompleteIsEditable && (this.ncData.ncPwadminObject.allowMarkDispActionComp === 'T')) {
                    e.cancel = false;
                }
            }
        }
    }

    onContentReady(e) {
        $log.info('NcDispositionManagerController::onContentReady', e);
        const selectedRowKeys = e.component.getSelectedRowKeys();
        if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
            e.component.selectRowsByIndexes(0);
        }
        $log.info('selected row data', e.component.getSelectedRowsData()[0]);
        const data = e.component.getSelectedRowsData()[0];
        this.vm.loadNonGridFields(data);
    }

    loadNonGridFields(data) {
        if (data && !this.isRowUpdated) {
            this.dispositionCode = data.disposition;
            this.updateMemoFields(data);
        }
    }

    rowUpdated(e) {
        $log.info('updating row');
        this.vm.isRowUpdated = true;
    }

    onCellClick(clickedCell) {
        $log.info('NcDispositionManagerController::onCellClick', clickedCell);

        var currentRow = clickedCell.component.getSelectedRowKeys()[0];

        if (currentRow && (clickedCell.data.ncLine !== currentRow.ncLine)) {
            clickedCell.component.selectRows(clickedCell.key);
        }

        const column = clickedCell.column;
        const dataField = column.dataField;
        const data = clickedCell.data;
        if (dataField !== 'actionCompleteBool' && dataField !== 'inspectionCompleteBool') {
            return;
        }

        if ((dataField == 'actionCompleteBool' && !data.actionCompleteIsEditable) || this.recordIsViewOnly || this.vm.currentRowIsReadOnly) {
            $log.info('action complete checkbox is NOT editable');
            return;
        } else {
            $log.info('action complete checkbox is are editable');
        }

        if ((dataField == 'inspectionCompleteBool' && !data.inspectionCompleteIsEditable) || this.recordIsViewOnly || this.vm.currentRowIsReadOnly) {
            $log.info('inspection complete checkbox is NOT editable');
            return;
        } else {
            $log.info('inspection complete checkbox is are editable');
        }

        if (angular.equals(dataField, 'inspectionCompleteBool')) {
            if (data.inspectionCompleteIsEditable) {
                if (clickedCell.data.inspectionCompleteBool) {
                    clickedCell.data.inspectionComplete = 'T';
                    if ((clickedCell.data.inspectionComplete !== clickedCell.data.inspectionCompleteOriginal) || this.vm.isRowUpdated == true) {
                        clickedCell.data.inspectedBy = this.vm.$state.$current.locals.globals.userService.userData.loginId;
                        clickedCell.data.updateDateInspected = true;
                    } else {
                        clickedCell.data.updateDateInspected = false;
                    }
                } else {
                    clickedCell.data.updateDateInspected = false; 
                    clickedCell.data.dateInspected = null;
                    clickedCell.data.inspectedBy = '';
                    clickedCell.data.inspectionComplete = 'F';
                }
                this.vm.setMemoEditStatus(currentRow);
                this.vm.setProcessButton();
            } else {
                clickedCell.data.inspectionCompleteBool = false;
                this.vm.setProcessButton();
            }
        } else if (angular.equals(dataField, 'actionCompleteBool')) {
            if (data.actionCompleteIsEditable) {
                if (clickedCell.data.actionCompleteBool) {
                    clickedCell.data.actionComplete = 'T';
                    if ((clickedCell.data.actionComplete !== clickedCell.data.actionCompleteOriginal) || this.vm.isRowUpdated == true) {
                        clickedCell.data.actionCompletedBy = this.vm.$state.$current.locals.globals.userService.userData.loginId;
                        clickedCell.data.updateDateActionCompleted = true;
                    } else {
                        clickedCell.data.updateDateActionCompleted = false;
                    }
                } else {
                    clickedCell.data.updateDateActionCompleted = false;
                    clickedCell.data.dateActionCompleted = null;
                    clickedCell.data.actionCompletedBy = '';
                    clickedCell.data.actionComplete = 'F';
                }
                this.vm.setMemoEditStatus(currentRow);
                this.vm.setProcessButton();
            } else {
                clickedCell.data.actionCompleteBool = false;
                this.vm.setProcessButton();
            }
        } else {
            $log.info('Not processing cellclick for dataField: ', dataField);
        }
    }

    setProcessButton() {
        this.dispositionManagerIsIncomplete = false;
        this.ncDispositionManagerData.forEach(c => {
            if ((c.ncLine.length == 1) ||
                (c.taskCode == "A" && !c.actionCompleteBool) ||
                (c.taskCode == "I" && !c.inspectionCompleteBool) ||
                (c.taskCode == "B" && !(c.actionCompleteBool && c.inspectionCompleteBool))) {
                this.dispositionManagerIsIncomplete = true;
            }
        });
    }

    processClick() {
        $log.info('processClick');
        this.ncDescription = $("#ncDescriptionMemo").html();
        if(this.originalncDescriptionMemo !== this.ncDescription){
                this.isRowUpdated = true;
        }
        if ((this.isRowUpdated)
            || (this.originalActionNeededMemo !== this.actionNeededMemo)
            || (this.originalActionTakenMemo !== this.actionTakenMemo)) {
            this.saveDispositionManager(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0])
                .then(data => {
                    this.processDispositionManagerService();
                });
        } else {
            this.processDispositionManagerService();
        }
    }
    processDispositionManagerService() {
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        this.ncDispositionManagerService.process(this.ncData)
            .then(response => {
                if (response.message) {
                    this.errorMessage = response.message;
                    angular.element('#errorMess').modal('show');
                } else {
                    this.unlockNC();
                    this.navBack();
                }
            });
    }

    saveAndUnlock(cleanup) {
        $log.info('saveAndUnlock');
        this.ncDescription = $("#ncDescriptionMemo").html();
        if(this.originalncDescriptionMemo !== this.ncDescription){
                this.isRowUpdated = true;
        }
        if ((this.isRowUpdated)
            || (this.originalActionNeededMemo !== this.actionNeededMemo)
            || (this.originalActionTakenMemo !== this.actionTakenMemo)
            || (this.originalncDescriptionMemo !== this.ncDescription)) {
            if (angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0].ncLine.length == 1) {
                this.saveNcLine(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0], cleanup);
            } else {
                this.saveDispositionManager(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0], cleanup);
            }
            if (!cleanup) {
                this.unlockNC();
            }
        } else {
            if (!cleanup) {
                this.unlockNC();
            } else {
                this.saveDispositionManager(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0], cleanup);
            }
        }
    }

    saveButtonClick() {
        $log.info('saveButtonClick');
        if (this.recordIsViewOnly) {  //no need to save or lock if in view only mode.
            this.navBack();
        } else {
            this.ncDescription = $("#ncDescriptionMemo").html();
            if(this.originalncDescriptionMemo !== this.ncDescription){
                this.isRowUpdated = true;
            }
            if ((this.isRowUpdated)
                || (this.originalActionNeededMemo !== this.actionNeededMemo)
                || (this.originalActionTakenMemo !== this.actionTakenMemo)
                || (this.originalncDescriptionMemo !== this.ncDescription)) {
                if (angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0].ncLine.length == 1) {
                    this.saveNcLine(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0])
                        .then(data => {
                            this.unlockNC();
                            this.navBack();

                        })
                } else {
                    this.saveDispositionManager(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0])
                        .then(data => {
                            this.unlockNC();
                            this.navBack();
                        });
                }
            } else {
                this.unlockNC();
                this.navBack();
            }
        }
    }

    saveNcLine(data, cleanup) {
        $log.info('saveNcLine');
        this.removeHeadAndBodyTagsFromHTML(this.ncData);
        this.ncData.ncline.forEach(c => {
            if (c.ncLetter === data.ncLetter) {
                c.description = this.ncDescription;
                c.isTextRevised = "T";
                c.attachmentGrp = this.ncDescriptionAttachSettings.attachmentGrp;
            }
        });

        return this.saveExistingNCData(this.ncData, cleanup);
    }

    saveData(rowData) {
        $log.info('saveData');
        return this.saveDispositionManager(rowData)
            .then(data => {
                return this.ncDispositionManagerData = data;
            },error => {});
    }

    saveDispositionManager(data, cleanup) {
        const dispositionSaveRequest = new NcDispositionManagerSaveRequestDto();
        dispositionSaveRequest.loginId = this.userData.loginId;
        dispositionSaveRequest.ncsn = data.ncsn;
        dispositionSaveRequest.ncLine = data.ncLine;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = data.actionComplete;
        dispositionSaveRequest.actionCompletedBy = data.actionCompletedBy;
        dispositionSaveRequest.inspectionComplete = data.inspectionComplete;
        dispositionSaveRequest.inspectedBy = data.inspectedBy;
        dispositionSaveRequest.attachmentGrpActionNeeded = this.actionNeededAttachSettings.attachmentGrp;
        dispositionSaveRequest.attachmentGrpActionTaken = this.actionTakenAttachSettings.attachmentGrp;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        dispositionSaveRequest.disposition = this.dispositionCode;
        dispositionSaveRequest.revision = data.revision + 1;
        dispositionSaveRequest.actionNeededText = this.actionNeededMemo;
        dispositionSaveRequest.actionTakenText = this.actionTakenMemo;
        dispositionSaveRequest.actionNeededMtsn = data.actionNeededMtsn;
        dispositionSaveRequest.actionTakenMtsn = data.actionTakenMtsn;
        dispositionSaveRequest.isActionNeededTextRevised = this.originalActionNeededMemo !== this.actionNeededMemo ? 'T' : 'F';
        dispositionSaveRequest.isActionTakenTextRevised = this.originalActionTakenMemo !== this.actionTakenMemo ? 'T' : 'F';
        dispositionSaveRequest.updateDateActionCompleted = data.updateDateActionCompleted;
        dispositionSaveRequest.updateDateInspected = data.updateDateInspected;
        dispositionSaveRequest.dateActionCompleted = data.dateActionCompleted;
        dispositionSaveRequest.dateInspected = data.dateInspected;
        return this.ncDispositionManagerService.saveDispositionManager(dispositionSaveRequest, cleanup);
    }

    saveNcDescriptionAttachments(attachmentGrp) {
        this.saveNcLine(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0]);
    }

    saveActionNeededAttachments(attachmentGrp) {
        this.saveData(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0]);
    }

    saveActionTakenAttachments(attachmentGrp) {
        this.saveData(angular.element('#gridContainer').dxDataGrid('instance').getSelectedRowsData()[0]);
    }

    auditTrailButtonClick() {
        var nonconformanceGetRequestDto = new NonconformanceGetRequestDto();

        nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
        nonconformanceGetRequestDto.loginId = this.userData.loginId;
        nonconformanceGetRequestDto.ncsn = this.ncsn;
        this.getAuditTrailData(nonconformanceGetRequestDto);
    }

    getAuditTrailData(nonconformanceGetRequestDto) {
        this.ncDispositionManagerService.getDispositionManagerAuditData(nonconformanceGetRequestDto).then(response => {
            if (response.message) {
                this.userMessage = response.message;
                angular.element('#userMessage').modal('show');
            }
            this.ncDispositionManagerAuditData = response;
        });
    }

    renderDispositionManagerAuditGrid() {

        $('#auditTrail').on('shown.bs.modal', function () {
            $('#gridContainerAuditTrail').dxDataGrid('instance').option('height', 190);
            $('#gridContainerAuditTrail').dxDataGrid('instance').option('paging', { pageSize: 3 });
        });

        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.ncDispositionManagerAuditData'
            },
            columns: this.ncDispositionManagerService.getNcDispositionManagerAuditColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncdispositionmanageraudit');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncdispositionmanageraudit', e);
                }
            },
            paging: { pageSize: 3 },
            wordWrapEnabled: true,
            height: 190,
            selection: { mode: 'single' },
            onSelectionChanged: this.onSelectionChangedAudit,
            onCellPrepared: this.onCellPreparedAudit,
            onContentReady: this.onContentReadyAudit
        };
        return gridConfig;
    }

    onCellPreparedAudit(e) {
        if (e.rowType == "data") {
            if (e.column.dataField === 'inspectionCompleteBool') {
                if (e.data.inspectionCompleteIsEditable) {
                    e.cellElement.addClass('ge-blue-background');
                } else {
                    e.cellElement.empty();
                }
            }
            if (e.column.dataField === 'actionCompleteBool') {
                if (e.data.actionCompleteIsEditable) {
                    e.cellElement.addClass('ge-blue-background');
                } else {
                    e.cellElement.empty();
                }
            }
        }
    }

    onSelectionChangedAudit(e) {
        $log.info('NcDispositionManagerAudit::onSelectionChanged e', e);
        this.selectedDisposition = e.selectedRowsData[0];

        const data = this.selectedDisposition;
        if (data) {
            this.vm.updateAuditMemoFields(data);
        }
    }

    onContentReadyAudit(e) {
        $log.info('NcDispositionManagerController::onContentReadyAudit', e);
        const selectedRowKeys = e.component.getSelectedRowKeys();
        if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
            e.component.selectRowsByIndexes(0);
        }
        $log.info('selected row data', e.component.getSelectedRowsData()[0]);
        const data = e.component.getSelectedRowsData()[0];
        if (data) {
            this.vm.updateAuditMemoFields(data);
        }
    }

    updateAuditMemoFields(data) {
        //Action Needed Memo
        const actionNeededMemoRequest = new MemoRequestDto();
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemoAudit(actionNeededMemoRequest)
            .then(result => {
                this.actionNeededMemoTextAudit = result.data.text;
                $log.info('actionNeededMemoAudit', [actionNeededMemoRequest, result]);
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        const actionTakenMemoRequest = new MemoRequestDto();
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.dataService.getMemoAudit(actionTakenMemoRequest)
            .then(result => {
                this.actionTakenMemoTextAudit = result.data.text;
                $log.info('actionTakenMemoAudit', [actionTakenMemoRequest, result]);
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;
    };

    navBack() {
        if (this.fromIP) {
            this.navigateBackToIP(this.ipStateData);
        } else if (this.fromState) {
            this.navigateBackTo(this.fromState, { ncsn: this.ncsn });
        } else {
            this.navigateToList();
        }
    }

    unlockNC() {
        let data = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "ncsn": this.ncData.ncsn
        }
        this.ncDispositionManagerService.unlock(data);
    }

     removeHeadAndBodyTagsFromHTML(ncData){
        for(let i = 0; i<ncData.ncline.length;i++){
            let htmlText = ncData.ncline[i].description;
            let wrapped = $("<div>" + htmlText + "</div>");
            wrapped.find("meta").remove();
            wrapped.find("title").remove();
            ncData.ncline[i].description = wrapped.html();
        }
    }

    stripMetaTitleTag(textHTML){
        let htmlText = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }
}

export default NcDispositionManagerController;
