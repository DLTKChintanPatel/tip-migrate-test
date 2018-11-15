// LINT_TAG 193067143C5FE84D5495746CF7056BC364B086B86A477411A40298D71FB3A1ED
'use strict';
import template from './assetStatusList.html!text';
import controller from './assetStatusList.controller';

let assetStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusListComponent;
