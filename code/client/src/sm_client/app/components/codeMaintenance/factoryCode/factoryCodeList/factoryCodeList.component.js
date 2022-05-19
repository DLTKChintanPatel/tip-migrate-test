// LINT_TAG 4E7FFF39890B9CE12564B846AB82646FD7BAB97A877C37BF563AE4CCB0D2684A
'use strict';
import template from './factoryCodeList.html-modified.js';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;
