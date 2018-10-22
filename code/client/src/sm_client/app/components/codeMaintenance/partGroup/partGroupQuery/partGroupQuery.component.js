// LINT_TAG 76DF3746CD153796B6AC0159F939682472CEA24B0707B449682AD26DBBDEFA10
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
