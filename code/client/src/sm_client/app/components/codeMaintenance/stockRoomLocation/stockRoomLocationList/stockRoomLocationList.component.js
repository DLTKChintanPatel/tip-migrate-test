// LINT_TAG 17CEE31FA72E85C9683FB38DF171DB98088B058FC9728AB40A737DCC50040EDF
'use strict';
import template from './stockRoomLocationList.html!text';
import controller from './stockRoomLocationList.controller';

let stockRoomLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomLocationListComponent;
