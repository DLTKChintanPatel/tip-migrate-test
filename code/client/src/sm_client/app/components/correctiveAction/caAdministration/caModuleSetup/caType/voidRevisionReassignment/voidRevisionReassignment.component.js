// LINT_TAG 3827EA0E14196B1FA7D34BAAC14B6847168664C5696E5AA806B84A4DCE3BA252
'use strict';
import template from './voidRevisionReassignment.html!text';
import controller from './voidRevisionReassignment.controller';

let voidRevisionReassignmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default voidRevisionReassignmentComponent;