'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

// var qbContext;

class QueryBuilderController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout) {
        super('QueryBuilderController', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.$timeout = $timeout;
        this.defaultQueryId = null;
        this.isDefault = false;
        this.colsrc = {};
        this.columns = [];
        this.colsrc.columns = this.columns;
        this.ops = new Map(); // group name, then array of operations for that group
        this.opsrc = {};
        this.valsrc = {};
        this.queryView = [];
        this.isQueryBuilderExpanded = false;
        this.bindCounter = 0;
        this.counter = 1;
        this.showActive = false;
        this.isQueryViewOnly = false;
        this.internalUser = (this.userData.restrictSupplier==null? true:false);
        this.queryType = null;
        this.useDefault = false;
        this.sortableOptionsQueryView = {
            connectWith: '#QueryParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.queryView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }

        this.qbContext = {};
        var self1 = this;
        
        this.vari = this.dataService.returnLanguage();
        if (this.vari) {
            this.lang = this.vari[0];  
        } else {
            
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self1.vari = self1.dataService.returnLanguage();
                self1.lang = self1.vari[0];
            });
        }
        $scope.$on('UPDATE_LANG',function(event,arg){
            self1.vari = self1.dataService.returnLanguage();
            self1.lang = self1.vari[0];
        });   

        $scope.$on('PREP_QUERYBUILDER', function(event, arg) {
            self1.qbContext = arg
            
            if ( self1.qbContext.queryType ) {
                self1.getSetup();
            }
        });
        $log.info("Ready to receive prep_querybuilder")
        $log.info("Broadcast for SEND_QB_PREP");
        $scope.$emit("SEND_QB_PREP", "ready");
    }

    getSetup() {
        $log.info("getSetup: " + this.qbContext.queryType);
        let params = { "queryType": this.qbContext.queryType };
        // var self = qbContext_;
        //add other modules with active status here &&
        if(params.queryType == "AM"){
            this.showActive = true;
        }else if (params.queryType == "SM"){
            this.showActive = true;
        } else{
            this.showActive = false; 
        }

        this.dataService.getQuerySetup(params).then(data => {
            $log.info('querySetup Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            } else {
                this.setup = data.data;
                
                for ( var item of this.setup.fields ) {
                    if ( "SUPPLIER_NUMBER" == item.displayKey || "SUPPLIER" == item.displayKey ) {
                        this.supplierField = item.id;
                    }
                    var newc = { "id": item.id,
                             "name": this.lang[item.displayKey],
                             "group": this.lang[item.groupingKey],
                             "opGroup": item.qOpGroupName
                            };
                    this.columns.push(newc);
                }
                
                for ( var item2 of this.setup.operations ) {
                    var newo = { "id": item2.id,
                             "name": /^\d/.test(item2.id) ? this.lang[item2.displayKey] : item2.displayKey,
                             "opGroup": item2.qOpGroupName,
                             "valAllowed": item2.valueAllowed,
                             "valType": item2.valueType
                            };
                    if ( this.ops.get(item2.qOpGroupName) ) {
                        this.ops.get(item2.qOpGroupName).push(newo);
                    } else {
                        this.ops.set(item2.qOpGroupName, [newo]);
                    }
                    // push selection choices into valsrc
                    if ( item2.choices ) {
                        let myOptName = "op" + item2.id;
                        let choices = [];
                        for ( var choice of item2.choices ) {
                            var newSelect = {
                                "id": choice.id
                            }
                            if ( choice.name && choice.name.length > 0 ) {
                                newSelect.name = this.lang[choice.name];
                            } else {
                                newSelect.name = choice.id;
                            }
                            choices.push(newSelect);
                        }
                        this.valsrc[myOptName] = choices;
                    }
                }
                //push the maps into opsrc
                let this_ = this;
                this.ops.forEach(function(val, key, map){
                    let name = "op" + key;
                    this_.opsrc[name] = val;
                });
                if ( this.internalUser ) {
                    this.getUserSavedQueries();
                } else {
                    this.getSupplierQuery();
                }
                // run the default
                if ( this.qbContext.autoLoad ) {
                    if ( this.qbContext.useDefault ) {
                        this.waitForDefaultQuery(this.$timeout, 1);
                    } else {
                        this.applyQuery();
                    }
                }
            } 
        });
    }

    waitForDefaultQuery($timeout, loop) {
        $log.info("waitForDefaultQuery", loop );
        if (!this.defaultQuery && loop < 20){
            $timeout(() => { this.waitForDefaultQuery($timeout, ++loop);}, 100);
        } else{
            $log.info("defaultQueryId: " + this.defaultQueryId);
            if(this.defaultQuery){ 
                this.runQuery(this.defaultQuery);
            } else {
                this.loadData();
            }
        }
    }

    getUserSavedQueries(eid) {
        $log.info("getUserSavedQueries:queryType: " + this.qbContext.queryType);
        let params = { "queryType": this.qbContext.queryType };
        
        this.dataService.getUserSavedQueries(params).then(data => {
            $log.info('getUserSavedQueries Received: ', data);
            if ( data.message ) {
                this.$state.go('error', { data: data.message });                    
            } else {
                let tempQueries = data.data.queries; 
                
                this.savedQueries = [];
               
                if ( tempQueries && tempQueries.length > 0 ) {
                    for ( var item of tempQueries ) {
                        let queryDetails = JSON.parse(item.conditions);
                        var newq = { "id": item.id,
                                "name": item.name,
                                "isDefault": (item.qDefault === 'T'),
                                "conditions": queryDetails.conditions
                                };
                        this.savedQueries.push(newq);
                        if ( newq.isDefault ) {
                            this.defaultQuery = newq;
                            this.defaultQueryId = newq.id;
                            this.currentQuery = this.defaultQuery;
                            this.currentQueryId = newq.id;
                            this.isDefault = true;
                            this.selectQueryId = newq.id;
                        }
                    }
                }
                if ( eid ) {
                    this.selectQueryId = eid;
                    this.currentQuery = this.getSavedQueryById(eid);
                    this.currentQueryId = eid;
                    this.isDefault = this.currentQuery.isDefault;
                    this.runQuery(this.currentQuery);
                }

                if ( this.currentQuery ) {
                    this.prepareUIFields();
                }     
            } 
        });
    }

    applyQuery() {
        $log.info("applyQuery");
        if( this.validateQueryBuilderRequiredFields() ) {
            var params = { queryType: this.qbContext.queryType };
            $log.info("applyQuery: " + params);
            var crit = this.captureConditions(); 
            let q = {
                "conditions" : crit
            }
            //Add other modules with Active status here &&
            if(params.queryType == "AM"){
                params.rStatus = this.isStatusActive;
            }else if(params.queryType == "SM"){
                params.rStatus = this.isStatusActive;
            }
            params.conditions = JSON.stringify(q);
            this.loadData(params);
        }
    }

    runQuery(query) {
        var params = { "queryType": this.qbContext.queryType };
        let q = {
            "conditions" : query.conditions
        }
        params.conditions = JSON.stringify(q);
        this.loadData(params);
    }

    loadData(params) {
        $log.info("loadData called");
        $log.info("loadFunction: " + typeof this.qbContext.loadFunction);
        this.qbContext.loadFunction.call(this.qbContext.ctx, params);
    }

    getSupplierQuery() {
        let query = {
            "id": -1,
            "name" : "defaultSupplier",
            "isDefault": false
        };
        query.conditions = [];
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }
    
    getColumnById(cid) {
        return this.columns.find(function(o){return o.id == cid});
    }

    getOpByGroupAndId(opGroup, oid) {
        var arr = this.ops.get(opGroup);
        return arr.find(function(o){return o.id == oid});
    }

    getOpById(oid) {
        var iter = this.ops.values();
        var arr;
        while ( arr = iter.next().value ) {
            var op = arr.find(function(o){return o.id === oid;});
            if ( op ) {
                return op;
            }
        }
    }

    getSavedQueryById(id) {
        return this.savedQueries.find(function (q) {
            return q.id === id;
        });
    }

    getSavedQueryByName(name) {
        return this.savedQueries.find(function (q) {
            return q.name === name;
        });
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap[this.qbContext.accessName].accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isQueryViewOnly = true;
        super.setScreenViewOnly(this.queryView);   
    }    

    prepareUIFields() {
        
        let column = {
            // id: this.counter++,
            elementType: "dropdownOper",
            displayLabelID: "BLANK",
            isRequired: false,
            isVisible: true,
            isReadOnly: false,
            datasourceName: "colsrc",
            dropdownselection: "columns",
            width: 'col-xs-12 col-sm-6 col-md-3 col-sm-2',
            // bindValue: "column" + this.bindCounter,
            ngChangeEventName: "onColumnChange"
        },
        operation = {
            // id: this.counter++,
            elementType: "dropdownOper",
            displayLabelID: "BLANK",
            isRequired: false,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "opsrc",
            width: 'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            //dropdownselection: "ops",
            // bindValue: "operation" + this.bindCounter,
            ngChangeEventName: "onOperationChange",
        },
        criteria = {
            // id: this.counter++,
            //elementType: "QBinput",
            displayLabelID: "CRITERIA",
            isVisible: true,
            isReadOnly: false,
            isRequired: false,
            drawRedBorder: false,
            width: 'col-xs-12 col-sm-6 col-md-5 col-sm-2',
            // bindValue: "criteria" + this.bindCounter,
            ngClickEventName: "deleteCondition"
        };

        this.queryView = [];
        this.counter = 1;
        this.bindCounter = 0;

        var self = this;

        if (this.currentQuery && this.currentQuery.conditions) {
            this.currentQuery.conditions.forEach(function (item, index) {
                self.bindCounter++;
    
                $log.info("columnValue: " + item.columnValue);
                let columnField = angular.copy(column);
                columnField.id = self.counter++;
                columnField.bindValue = "column" + self.bindCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = self.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => { self.onColumnChange(bindValue, id) };

                let field = self.getColumnById(item.columnValue);
                let opGroup = "op" + field.opGroup;
                $log.info("prepareUIFields opGroup: " + opGroup);
    
                let operationField = angular.copy(operation);
                operationField.id = self.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + self.bindCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = self.opsrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => { self.onOperationChange(bindValue, id) };

                let op = self.getOpById(item.operationValue);
                $log.info("prepareUIFields op: " + op);
    
               
                let criteriaField = angular.copy(criteria);
                criteriaField.id = self.counter++;
                criteriaField.bindValue = "criteria" + self.bindCounter;
                criteriaField.dataSource = self.valsrc;
                switch ( op.valType ) {
                    case "date":
                        criteriaField.elementType = "QBinputDate";
                        break;
                    case "number":
                        criteriaField.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        criteriaField.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        criteriaField.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        criteriaField.elementType = "QBchoice";
                        criteriaField.dropdownselection = "op" + op.id;
                        break;
                    case "choicemulti":
                        criteriaField.elementType = "QBchoicemulti";
                        criteriaField.dropdownselection = "op" + op.id;
                        break;
                    default:
                        criteriaField.elementType = "QBinput";
                        break;
                }
                switch ( op.valType ) {
                    case "listtext":
                        criteriaField.defaultValue = item.criteriaValue.join(',');
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "doubledate":
                    case "doublenumber":
                        criteriaField.defaultValue2 = item.criteriaValue[1];
                        criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                        criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                        criteriaField.defaultValue = item.criteriaValue[0];
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "choicemulti":
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue
                        break;
                    default:
                        if ( op.valAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0];
                        } else {
                            criteriaField.defaultValue = "";
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                criteriaField.ngClickEvent = (id) => { self.deleteCondition(id) };
                if ( item.criteriaValue ) $log.info("criteriaField.length: " + item.criteriaValue.length);
                
                self.queryView.push(columnField);
                self.queryView.push(operationField);
                self.queryView.push(criteriaField);
                
            });
        }
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([this.queryView]);
    }

    clearFilters() {
        $log.info("clear");
        try {
            while(this.queryView.length)
                this.deleteCondition(this.queryView[2].id);
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
    }


    defaultUIFields() {
        this.queryView = [         
            {
                id: this.counter++,
                elementType: "dropdownOper",
                displayLabelID: "BLANK",
                isRequired: false,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "colsrc",
                dropdownselection: "columns",
                bindValue: "column" + this.bindCounter,
                ngChangeEventName: "onColumnChange"
            },
            {
                id: this.counter++,
                elementType: "dropdownOper",
                displayLabelID: "BLANK",
                isRequired: false,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "opsrc",
                dropdownselection: "",
                bindValue: "operation" + this.bindCounter,
                ngChangeEventName: "onOperationChange",
            },
            {
                id: this.counter++,
                elementType: "QBinput",
                displayLabelID: "CRITERIA",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "valsrc",
                bindValue: "criteria" + this.bindCounter,
                ngClickEventName: "deleteCondition"
            }
        ];
    }

    onChangeOfSavedQueryDropdown() {
        $log.info("onChangeOfSavedQueryDropdown");
        //this.defaultUiFields();
        this.clearFilters();
        $log.info("selectQueryId: " + this.selectQueryId);
        this.currentQuery = this.getSavedQueryById(this.selectQueryId);
        this.currentQueryId = this.selectQueryId;
        this.isDefault = this.currentQuery.isDefault;
        this.prepareUIFields();
        // this.triggerDependencyChangesForQuantityViewUiFields();
        //let unusefulVar = this.currentQuery.isDefault ? this.updateDefaultQueryVars(true) : this.updateDefaultQueryVars(false);
        this.runQuery(this.currentQuery);
    }

    onColumnChange(bindValue,id) {
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);
        let ogName = field.opGroup;
        $log.info("ogName: " + ogName);
        this.lookUpUIElementById[id+1].dropdownselection = "op" + ogName;
        let valField = this.lookUpUIElementById[id+2];
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";
    }

    onOperationChange(bindValue,id) {
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onOperationChange.oid = " + oid);
        if ( oid ) {
            let op = this.getOpById(oid);
            var element = this.lookUpUIElementById[id+1];
            if ( op.valAllowed == "F" ) {
                element.isReadOnly = true;
                element.bindValue = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                switch ( op.valType ) {
                    case "date":
                        element.elementType = "QBinputDate";
                        break;
                    case "number":
                        element.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        element.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        element.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        element.elementType = "QBchoice";
                        element.dropdownselection = "op" + oid;
                        break;
                    case "choicemulti":
                        element.elementType = "QBchoicemulti";
                        element.dropdownselection = "op" + oid;
                        break;
                    default:
                        element.elementType = "QBinput";
                        break;
                }
            }
            
        }
    }

    captureConditions() {
        $log.info("captureConditions");
        let conditions = [];
        let delim = "[" + this.dataService.getListDelimiters() + "]";
        $log.info("delim: " + delim);
        let sreg = new RegExp(delim)
        $log.info("sreg: " + sreg);

        let self = this;
        
        let tempCondition = {};
        this.queryView.forEach(function (element, index) {
            let key = null;
            switch ( index%3 ) {
                case 0:
                    key = "columnValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    }
                    break;
                case 1:
                    key = "operationValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    }
                    break;
                case 2:
                    key = "criteriaValue";
                    let op = self.getOpById(tempCondition.operationValue);
                    if ( op.valAllowed == "T" ) {
                        switch ( op.valType ) {
                            case "listtext":
                                var result = [];
                                let str = element.dataSource[element.bindValue];
                                $log.info("str: " + str);
                                let temp = str.split(sreg);
                                temp.forEach(function(s){
                                    $log.info("s: " + s);
                                    if ( s.trim() ) {
                                        result.push(s.trim());
                                    }
                                });
                                tempCondition[key] = result;
                                break;
                            case "doubledate":
                                tempCondition[key] = [self.dateToFrmtDate(element.dataSource[element.bindValue])];
                                tempCondition[key].push(self.dateToFrmtDate(element.dataSource[element.bindValue2]));
                                break;
                            case "doublenumber":
                                tempCondition[key] = [(element.dataSource[element.bindValue])];
                                tempCondition[key].push(element.dataSource[element.bindValue2]);
                                break;
                            case "date":
                                let tdate = element.dataSource[element.bindValue];
                                let tstr = self.dateToFrmtDate(tdate);
                                tempCondition[key] = [tstr];
                                break;
                            case "choicemulti":
                                tempCondition[key] = element.dataSource[element.bindValue];
                                break;
                            default:
                                tempCondition[key] = [(element.dataSource[element.bindValue])];
                                break;
                        }
                    }
                    
                    conditions.push(tempCondition);
                    tempCondition = {};
                    break;
                default:
                    break;
            }
        });

       $log.info("captureConditions: " + JSON.stringify(conditions) );
       return  conditions;
    }

    openSaveQueryModal() {
        let isValid = false;
        try {
           isValid = this.validateQueryBuilderRequiredFields();
        } catch (e) {
           console.log('some error while validating query builder');
        }
        if(!isValid) {
           this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
           angular.element('#warningMess').modal('show');
           return;
        }
        if ( this.currentQuery ) {
            this.newQueryName = this.currentQuery.name;
        }
        this.markDefault = this.isDefault;
       angular.element('#SaveQueryModal').modal('show');
    }

    openDeleteQueryModal() {
        if (!this.currentQueryId || this.isDefaultQueryLoaded) {
            return;
        }
        angular.element('#DeleteQueryModal').modal('show');
    }

    addCondition() {
        var self = this;
        $log.info('addCondition:counter: ', this.counter);
        this.bindCounter++;
        let columnField = {
            id: this.counter++,
            elementType: "dropdownOper",
            isRequired: false,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "colsrc",
            dataSource: this.colsrc,
            dropdownselection: "columns",
            bindValue: "column" + this.bindCounter,
            width: 'col-xs-12 col-sm-6 col-md-3 col-sm-2',
            ngChangeEventName: "onColumnChange"    
        };
        columnField.ngChangeEvent = (bindValue, id) => { self.onColumnChange(bindValue, id) };
        this.queryView.push(columnField);
        
        let operationField = {
            id: this.counter++,
            elementType: "dropdownOper",
            isRequired: false,
            isVisible: true,
            isReadOnly: false,
            dataSourceName: "opsrc",
            dataSource: this.opsrc,
            dropdownselection: "",
            bindValue: "operation" + this.bindCounter,
            width: 'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            ngChangeEventName: "onOperationChange"
        };
        operationField.ngChangeEvent = (bindValue, id) => { self.onOperationChange(bindValue, id) };
        this.queryView.push(operationField);
        
        let criteriaField = {
            id: this.counter++,
            elementType: "QBinput",
            isVisible: true,
            isReadOnly: false,
            isRequired: false,
            drawRedBorder: false,
            dataSourceName: "valsrc",
            dataSource: this.valsrc,
            bindValue: "criteria" + this.bindCounter,
            displayLabelID: "BLANK",
            width: 'col-xs-12 col-sm-6 col-md-5 col-sm-2',
            ngClickEventName: "deleteCondition"                
        };
        criteriaField.ngClickEvent = (id) => { self.deleteCondition(id) };
        this.queryView.push(criteriaField);
       
    //    this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    //let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([this.queryView]);
        $log.info('addCondition:counter: ', this.counter);
    }

    deleteCondition(id) {
        var index = -1;
        var i;
        for (i in this.queryView) {
            if (this.queryView[i].id == id) {
                index = i;
                break;
            }
        }
        
        if (index !== -1) {
            for (var j = index-2; j <= index; j++) {
                if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index-2, 3);
        }
    }

    saveQuery() {
        let crit = this.captureConditions();
        
        let equery = this.getSavedQueryByName(this.newQueryName);
        
        let qdef = this.markDefault ? "T" : "F";
        if ( this.qbContext.useDefault ) {
            if ( !this.savedQueries || this.savedQueries.length == 0 ) {
                qdef = "T";
            }
            if ( this.savedQueries.length == 1 && equery ) {
                qdef = "T";
            }
        } else {
            qdef = "F"
        }
        let q = {
            "conditions" : crit
        }
       
        let qId = 0;
        if ( equery ) {
            qId = equery.id;
        }

        var params = {
            "id": qId,
            "name": this.newQueryName,
            "queryType": this.qbContext.queryType,
            "qDefault":  qdef,
            "conditions": JSON.stringify(q)
        }
       
        var self = this;
        
        //TODO
        this.dataService.saveUserQuery(params).then(data => {
                $log.info('Received: ', data);
                self.querySaveComplete = true;
                var savedId = data.data.id;
                $log.info("savedId: " + savedId)
                if ( this.internalUser && this.isDefault ) {
                    self.defaultSuppliers();
                }
                self.getUserSavedQueries(savedId);
            });
    }

    //TODO
    deleteQuery() {
        var self = this;
        var params = {
            id: this.currentQuery.id,
            queryType: this.qbContext.queryType
        }
        this.dataService.deleteUserQuery(params).then(data => {
                console.log('query deleted successfully');
                self.newQueryName = "";
                self.getUserSavedQueries();
                self.waitForDefaultQuery(this.$timeout, 1);
            });
    }

    defaultSuppliers() {
        this.dataService.getDefaultVNumbers().then(data =>{
            $log.info("defaultSuppliers: " + data.data);
            if ( data ) {
                $log.info("vnumbers: " + data.data.vnumbers.length);
                this.dataService.getUser().getUserData().suppliers = data.data.vnumbers;
                $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            }
        }); 
    }

    drawRedBorders() {        
        this.queryView.forEach(function (element, index) {
               if (element.isRequired && !element.dataSource[element.bindValue]) {
                    element.drawRedBorder = true;
               }
           }); 
    }

    eraseRedBorders() {
        this.queryView.forEach(function (element, index) {
                element.drawRedBorder = false;
        });
    }

    //TODO
    validateQueryBuilderRequiredFields() {
        $log.info("validateQueryBuilderRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        $log.info("validate dateRegExp: " + dateRegExp);
        try {   
            
            let queryConditions = this.captureConditions();
            let columnValue;
            let operationValue;
            let criteriaValue;
            $log.info("queryConditions.length: " + queryConditions.length);
            validate:
            for (let i = 0; i < queryConditions.length; i++) {

                columnValue = queryConditions[i].columnValue;
                $log.info("columnValue: " + columnValue);
                operationValue = queryConditions[i].operationValue;
                $log.info("operationValue: " + operationValue);
                criteriaValue = queryConditions[i].criteriaValue;
                $log.info("criteriaValue: " + criteriaValue);

                if ( !columnValue ) {
                    isValid = false;
                    break validate;
                }
                if ( !operationValue ) {
                    isValid = false;
                    break validate;
                }
                let operation = this.getOpById(operationValue);
                if ( operation.valAllowed == "T" ) {
                    if ( !criteriaValue || criteriaValue.length == 0 ) {
                        isValid = false;
                        break validate;
                    }
                    switch ( operation.valType ) {
                        case "doublenumber":
                            if ( !criteriaValue[0] || !criteriaValue[1] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( !(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0])) ) {
                                isValid = false;
                                break validate;
                            }
                            if ( !(typeof criteriaValue[1] === 'number' && isFinite(criteriaValue[1])) ) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "doubledate":
                            if ( !criteriaValue[0] || !criteriaValue[1] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( (typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) &&
                                    (typeof criteriaValue[1] === 'string' || criteriaValue[1] instanceof String) ) {
                                if ( !dateRegExp.test(criteriaValue[0]) || !dateRegExp.test(criteriaValue[1]) ) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "number":
                            if ( !criteriaValue[0] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( !(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0])) ) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "date":
                            if ( !criteriaValue[0] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( (typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) ) {
                                if ( !dateRegExp.test(criteriaValue[0]) ) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        default:
                            // covers "text", "listtext", "choice", and "choicemulti"
                            if ( !criteriaValue[0] ) {
                                isValid = false;
                                break validate;
                            }
                            if ( criteriaValue[0] == null ) {
                                isValid = false;
                                break validate;
                            }
                            for ( let j = 0; j < criteriaValue.length; j++ ) {
                                if ( !(typeof criteriaValue[j] === 'string' || criteriaValue[j] instanceof String) ) {
                                    isValid = false;
                                    break validate;
                                }
                            }
                            break;
                    }                    
                }
            } //for each condition

        }   catch (e) {
            $log.info("catch block");
            isValid = false;
        }
        
        if(!isValid){
            try {
                this.drawRedBorders();    
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }
        return isValid;    
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }

}


export default QueryBuilderController;