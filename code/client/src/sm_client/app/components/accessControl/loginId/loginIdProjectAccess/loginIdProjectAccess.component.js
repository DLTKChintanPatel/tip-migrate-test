// LINT_TAG BB5429D827E3E885699CDDC75FBF66E3625064541F0196DE9629FF26DD1282A3
'use strict';
import template from './loginIdProjectAccess.html!text';
import controller from './loginIdProjectAccess.controller';

let loginIdProjectAccessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdProjectAccessComponent;
