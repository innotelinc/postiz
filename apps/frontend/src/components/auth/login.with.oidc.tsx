'use client';

import { OauthProvider } from '@gitroom/frontend/components/auth/providers/oauth.provider';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useVariables } from '@gitroom/react/helpers/variable.context';

export const LoginWithOidc = () => {
  const { isGeneral, genericOauth } = useVariables();
  const t = useT();

  if (!(isGeneral && genericOauth)) {
    return null;
  }

  return (
    <div className="flex flex-col flex-1">
      <div>
        <h1 className="text-[40px] font-[500] -tracking-[0.8px] text-start cursor-pointer">
          {t('sign_in', 'Sign In')}
        </h1>
      </div>
      <div className="flex flex-col mt-[32px]">
        <OauthProvider />
      </div>
    </div>
  );
};
