import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { User } from '../../core/dummy-json.models';

// Users follows the same action naming pattern even though it is route-registered.
export const userActions = createActionGroup({
  source: 'Users',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ users: User[] }>(),
    'Load Failure': props<{ error: string }>(),
    Filter: props<{ emailQuery: string }>(),
  },
});
