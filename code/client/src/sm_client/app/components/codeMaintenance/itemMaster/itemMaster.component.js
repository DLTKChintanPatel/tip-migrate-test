// LINT_TAG 5D3C7C64431623EC0F9F3AD0624DB39B26F69007878E5FF34E90979F39876867
'use strict';
import template from './itemMaster.html!text';
import controller from './itemMasterState.controller';

let itemMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterComponent;