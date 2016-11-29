'use strict';

import template from './grid.html!text';
import controller from './grid.controller';

let gridComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			gridcontainer: '=',
			gridconfig: '=',
			results: '=',
			gridcolumns: '=',
			gridcanedit: '=',
			iscomplete: '=',
			recordisviewonly: '='
		},
		bindToController: true
	};
};

export default gridComponent;
