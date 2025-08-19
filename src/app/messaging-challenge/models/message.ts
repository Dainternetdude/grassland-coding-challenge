export abstract class Message {

  constructor(
    public readonly from: string,
    public readonly profilePictureUrl: string,
    public readonly content: any,
    public readonly type: MessageType
  ) {
  }

}

export enum MessageType {
    TEXT_MESSAGE,
    IMAGE_MESSAGE
}
