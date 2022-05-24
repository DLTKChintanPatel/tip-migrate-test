// LINT_TAG 538E07703606E734502BF8D430701F622D147E0B59A6D51D5F8C00C82CE75775
'use strict';
import template from './riMasterRelationFirstReceipt.html-modified.js';
import controller from './riMasterRelationFirstReceipt.controller';

let riMasterRelationFirstReceiptComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationFirstReceiptComponent;
