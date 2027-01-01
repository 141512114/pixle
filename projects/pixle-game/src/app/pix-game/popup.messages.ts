import { IPopUp } from '@interface/popup-message.interface';

export const MISSING_PIXLE_MSG: IPopUp = {
  headline: 'Missing pixle data!',
  message_body: "Something went wrong while creating today's pixle.",
};
export const SUCCESS_PIXLE_MSG: IPopUp = {
  headline: 'Congratulations!',
  message_body:
    "You've made it, keep going!<br>Challenge your friends and family by sharing your score.",
};
export const FAILED_PIXLE_MSG: IPopUp = {
  headline: 'No way!',
  message_body:
    "That's it, you've lost.<br>But I believe in you, hang in there!",
};
