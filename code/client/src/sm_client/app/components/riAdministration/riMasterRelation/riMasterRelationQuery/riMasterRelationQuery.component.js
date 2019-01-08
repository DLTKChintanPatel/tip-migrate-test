// LINT_TAG 640812382F71B8EC903853FAAE8FC08EE6727D989B63405D5A606C756372B69C
'use strict';
import template from './riMasterRelationQuery.html!text';
import controller from './riMasterRelationQuery.controller';

let riMasterRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationQueryComponent;
