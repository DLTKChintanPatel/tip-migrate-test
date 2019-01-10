// LINT_TAG 2B2F868DC11133569C6A721AB054ECB71F66398B8E2DC2A2E3CF29E894805565
'use strict';
import template from './inspectionLevel.html!text';
import controller from './inspectionLevelState.controller';

let inspectionLevelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelComponent;