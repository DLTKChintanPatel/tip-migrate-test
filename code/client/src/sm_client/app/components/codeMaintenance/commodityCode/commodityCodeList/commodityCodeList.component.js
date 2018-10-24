// LINT_TAG FAE6021FD1AA84C3123D41B61B42D420F9C47FC1C55F73C773ED79017534611C
'use strict';
import template from './commodityCodeList.html!text';
import controller from './commodityCodeList.controller';

let commodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeListComponent;
