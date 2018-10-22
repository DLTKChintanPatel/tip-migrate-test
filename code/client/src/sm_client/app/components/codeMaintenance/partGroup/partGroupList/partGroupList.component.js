// LINT_TAG BA67C39149498328EC58B8E21A745318BA8E609EB8091FFBEEBD9A3C753537AE
'use strict';
import template from './partGroupList.html!text';
import controller from './partGroupList.controller';

let partGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupListComponent;
