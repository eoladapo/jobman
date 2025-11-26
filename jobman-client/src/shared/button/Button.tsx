import React, { FC, ReactElement } from 'react';
import { IButtonProps } from '../shared.interface';

const Button: FC<IButtonProps> = ({ id, label, className, disabled, role, type, testId, onClick }): ReactElement => {
  return (
    <button data-testid={testId} id={id} onClick={onClick} type={type} className={className} role={role} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
