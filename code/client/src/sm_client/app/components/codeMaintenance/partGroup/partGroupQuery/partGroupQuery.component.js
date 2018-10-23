// LINT_TAG 46D950D4B472DCB33913D935092B99E744E5AB6DCBF803205278C4053EBA28A7
'use strict';
import template from './partGroupQuery.html!text';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
