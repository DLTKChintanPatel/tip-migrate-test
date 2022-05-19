'use strict';

import template from './amAuditTypeList.html-modified.js';
import controller from './amAuditTypeList.controller';

let amAuditTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amAuditTypeListComponent;
