/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Button, ConfigProvider, Tooltip } from "antd";
import React from "react";

const Btn: React.FC<{
  fun?: (e: any) => void;
  isPending?: boolean;
  shape?: "default" | "circle" | "round" | "square";
  icon?: React.ReactNode;
  text?: string;
  size?: "small" | "medium" | "large";
  responsive?: boolean;
  tooltip?: string;
  styles?: string;
  htmlType?: "submit" | "button";
}> = ({
  fun,
  isPending,
  shape = "default",
  icon,
  text,
  responsive,
  tooltip,
  size,
  styles,
  htmlType,
}) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Button: {
            defaultHoverBg: "#ffffff",
            defaultHoverColor: "black",
            defaultHoverBorderColor: "black",
          },
        },
      }}
    >
      {tooltip != undefined ? (
        <Tooltip title={tooltip}>
          <div
            className={`${responsive ? "lg:hidden block" : "lg:block hidden"} `}
          >
            <Button
              id={text}
              aria-label={text}
              onClick={fun}
              disabled={isPending}
              shape={shape}
              size={size}
              icon={icon}
            >
              {text}
            </Button>
          </div>
        </Tooltip>
      ) : (
        <div>
          <Button
            id={text}
            aria-label={text}
            onClick={fun}
            className={`${styles}`}
            htmlType={htmlType}
            shape={shape}
            size={size}
            icon={icon}
          >
            {text}
          </Button>
        </div>
      )}
    </ConfigProvider>
  );
};

export default Btn;
