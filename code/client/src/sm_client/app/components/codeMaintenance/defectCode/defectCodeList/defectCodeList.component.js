// LINT_TAG 447E867121BDCDBC978E6B408DFAE85D583432E86DA154E5DED30378F7AA81D1
'use strict';
import template from './defectCodeList.html!text';
import controller from './defectCodeList.controller';

let defectCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeListComponent;
