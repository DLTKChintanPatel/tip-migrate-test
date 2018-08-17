var processMonthlyResults = requirePO('ProcessMonthlyResults');

var Qualitative = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".Qualitative";
    self.link = self.parent.qualitativeTab;
    self.url = self.parent.qualitativeUrl;
    self.scope = self.parent.scope.$('qualitative');
    
    self.qualitativeRatingField = self.scope.$('input[ng-model="vm.domain.qualitativeRate.totalScore"]');

    //These elements are populated dynamically based on the supplier's settings found in:
    //Supplier Management > Administration > Code Maintenance > Qualitative Indicator
    self.rows = element.all(by.repeater("rec in vm.domain.supplierQualitativeRecords"));

    self.getTable = function() {
        var tableObj = [];
        return self.rows.each(function(row){
            row.$('label').getText().then(function(label) {
                return row.$('input[ng-model="rec.qicWeight"]').getAttribute('value').then(function(weight) { 
                    return row.$('input[ng-model="rec.qicRank"]').getAttribute('value').then(function(rank) { 
                        return row.$('input[ng-model="rec.qicScore"]').getAttribute('value').then(function(score) { 
                            var rowObj = {
                                "QIC Code": label,
                                "Weight": weight,
                                "Rank": rank,
                                "Score": score
                            };
                            return rowObj;
                        });
                    });
                });
            })
            .then(function(rowObj) {
                tableObj.push(rowObj);
                // console.log('Added rowObj: ', rowObj);
            });
        })
        .then(function() {
            return tableObj;
        });
    };
};
module.exports = new Qualitative();