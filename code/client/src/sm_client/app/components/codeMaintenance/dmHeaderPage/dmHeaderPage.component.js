// LINT_TAG F5123F23725D0E1975290051C28D04C22CD8C3C91F8D3248E8B516979CBB4360
'use strict';
import template from './dmHeaderPage.html!text';
import controller from './dmHeaderPage.controller';

let dmHeaderPageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageComponent;