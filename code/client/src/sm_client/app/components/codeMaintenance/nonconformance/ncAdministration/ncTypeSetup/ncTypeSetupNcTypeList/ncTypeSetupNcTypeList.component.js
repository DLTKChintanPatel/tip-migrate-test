// LINT_TAG E05824016E9DF965435CDB4954AE99FF4744B2DE18CB6CBE48B63363A7568C9
'use strict';

import template from './ncTypeSetupNcTypeList.html!text';
import controller from './ncTypeSetupNcTypeList.controller';

let ncTypeSetupNcTypeListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupNcTypeListComponent;