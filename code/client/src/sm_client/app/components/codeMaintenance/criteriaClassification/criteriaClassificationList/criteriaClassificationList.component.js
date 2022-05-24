// LINT_TAG 808803E9E68C8DA7C0067DBB60FDF5AA491BA1EF0F198C7C93E3201AE7A9B218
'use strict';
import template from './criteriaClassificationList.html-modified.js';
import controller from './criteriaClassificationList.controller';

let criteriaClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationListComponent;
