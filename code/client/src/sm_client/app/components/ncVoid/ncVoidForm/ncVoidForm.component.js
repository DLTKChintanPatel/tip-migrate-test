'use strict';

import template from './ncVoidForm.html!text';
import controller from './ncVoidForm.controller';

let ncVoidFormComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncVoidFormComponent;