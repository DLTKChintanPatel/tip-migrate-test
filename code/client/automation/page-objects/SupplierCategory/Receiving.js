//Receiving Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var Receiving = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".Receiving";
    self.link = self.parent.receivingTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "receiving") and contains(@style, "display: block;")]'));

    //Scale Factor
    self.rateMethodDropdown = self.scope.$('select[ng-model="vm.winOrScaleDel"]');
        self.rateMethodOptions = self.rateMethodDropdown.$$('option');
    self.excludeReceiversField = self.scope.$('input[ng-model="vm.recPurchaseTypes"]');
    //Delivery Window
    self.allowableDaysEarlyField = self.scope.$('input[ng-model="vm.earlyShipDays"]');
    self.allowableDaysLateField = self.scope.$('input[ng-model="vm.lateShipDays"]');
    //Date Type
    self.dateScheduledCheckbox = self.scope.$('input[ng-change="vm.updateRecDate(\'dateScheduled\')"]');
    self.datePromisedCheckbox = self.scope.$('input[ng-change="vm.updateRecDate(\'datePromised\')"]');
    self.dateMrpNeededCheckbox = self.scope.$('input[ng-change="vm.updateRecDate(\'dateMRP\')"]');
    //Receivers with no Date
    self.ignoreBlankDatesRadio = self.scope.$('input[ng-model="vm.nullDateOntime"][value="F"]');
    self.treatBlankDatesRadio = self.scope.$('input[ng-model="vm.nullDateOntime"][value="T"]');
    //Quality Weighting
    self.piecesQualityWeightField = self.scope.$('input[ng-model="vm.riWeightPieces"]');
    self.lotsQualityWeightField = self.scope.$('input[ng-model="vm.riWeightLots"]');
    //Delivery Weighting
    self.piecesDeliveryWeightField = self.scope.$('input[ng-model="vm.riDelivPieces"]');
    self.lotsDeliveryWeightField = self.scope.$('input[ng-model="vm.riDelivLots"]');
    //Scale Factor div below is inside the tipgrid element; may have to refactor TipGrid.js......
    self.scaleFactorGrid = self.scope.$('div#recDeliveryGridContainer');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'correctiveAction\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'nonconformance\')"]');

    self.invalidDeliveryTotalMessage = 'Receiving Delivery weights total should be 100';
    self.invalidQualityTotalMessage = 'Receiving Quality weights total should be 100';

    self.changeRateMethod = function(rateMethod) {
        self.rateMethodDropdown.element(by.xpath('option[contains(text(),"' + rateMethod + '")]')).click();
    };

    self.sumSection = function (section) {
        var deliveryFieldsToSum = ['piecesDeliveryWeightField', 'lotsDeliveryWeightField'];
        var qualityFieldsToSum = ['piecesQualityWeightField', 'lotsQualityWeightField'];

        var tabStr = 'self.'
        var continueAdding = true;
        var sectionSum = 0;
        var sectionStr = section + 'FieldsToSum';
        var fieldsToSum = eval(sectionStr);

        function addFields(fieldsToSum, index) {
            fieldsToSum = fieldsToSum;
            index = (index + 1) || 0;
            return new Promise(function (resolve) {
                var fieldStr = tabStr + fieldsToSum[index];
                var elem = eval(fieldStr);
                elem.getAttribute('value').then(function (value) {
                    sectionSum += parseInt(value);
                    if (index == (fieldsToSum.length - 1)) {
                        continueAdding = false;
                    }
                }).then(function () {
                    resolve(continueAdding);
                });
            }).then(function (continueAdding) {
                return continueAdding ?
                    addFields(fieldsToSum, index) :
                    sectionSum;
            });
        }

        return addFields(fieldsToSum);
    };
};
module.exports = new Receiving();