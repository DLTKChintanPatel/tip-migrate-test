'use strict';

import template from './ncTypeSetupComments.html!text';
import controller from './ncTypeSetupComments.controller';

let ncTypeSetupCommentsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCommentsComponent;