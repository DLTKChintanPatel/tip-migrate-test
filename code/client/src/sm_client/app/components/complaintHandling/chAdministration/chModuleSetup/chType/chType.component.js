// LINT_TAG F37BC4C4C2302171103405F9C6DBC069B6E9E04A65A365D7957637003CFF7F11
'use strict';
import template from './chType.html-modified.js';
import controller from './chTypeState.controller';

let chTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeComponent;