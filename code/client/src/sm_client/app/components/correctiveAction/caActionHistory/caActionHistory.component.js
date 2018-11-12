// LINT_TAG 62A781595DD61E4DB6A8F1E2FEBBC3675D9CAD240B205DA571EA53C18A5B4B8D
'use strict';
import template from './caActionHistory.html!text';
import controller from './caActionHistory.controller';

let caActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caActionHistoryComponent;