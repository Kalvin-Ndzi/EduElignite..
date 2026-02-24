import { useAuth } from './useAuth';
import { ROLES } from '../utils/constants';

export const useRole = () => {
  const { user, hasRole } = useAuth();
  return {
    role: user?.role,
    isSystemAdmin: user?.role === ROLES.SYSTEM_ADMIN,
    isSchoolAdmin: user?.role === ROLES.SCHOOL_ADMIN,
    isTeacher:     user?.role === ROLES.TEACHER,
    isStudent:     user?.role === ROLES.STUDENT,
    isParent:      user?.role === ROLES.PARENT,
    hasRole,
    can: (action) => {
      const permissions = {
        'manage_schools':  [ROLES.SYSTEM_ADMIN],
        'manage_teachers': [ROLES.SYSTEM_ADMIN, ROLES.SCHOOL_ADMIN],
        'manage_students': [ROLES.SYSTEM_ADMIN, ROLES.SCHOOL_ADMIN],
        'enter_grades':    [ROLES.TEACHER],
        'view_own_grades': [ROLES.STUDENT],
        'view_child':      [ROLES.PARENT],
      };
      return permissions[action]?.includes(user?.role) ?? false;
    },
  };
};

export default useRole;
