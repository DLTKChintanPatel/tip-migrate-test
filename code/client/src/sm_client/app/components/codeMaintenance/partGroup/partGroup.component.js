// LINT_TAG 4A77D741DF58F3DAB7E77327C4F45C905FA740AE17C93EB67C8236828B323D2A
'use strict';
import template from './partGroup.html!text';
import controller from './partGroup.controller';

let partGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupComponent;
