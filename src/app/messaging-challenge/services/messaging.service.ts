import {Injectable} from '@angular/core';
import {of, from, BehaviorSubject} from 'rxjs';
import {TextMessage} from '../models/text-message';
import {ImageMessage} from '../models/image-message';
import {concatMap, delay} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MessagingService {

  private newMessage = new BehaviorSubject<(TextMessage | ImageMessage)[]>([])
  // really don't want to change the interface from an observable
  public readonly messages$ = this.newMessage.asObservable()

  constructor() {
    const messageList = from([
      new TextMessage('Anna', 'assets/person2.png', 'Hello!'),
      new TextMessage('Bob', 'assets/person1.jpeg', 'Hi!'),
      new TextMessage('Anna', 'assets/person2.png', 'How have you been?'),
      new TextMessage('Bob', 'assets/person1.jpeg', 'I have been well, thanks for asking!'),
      new TextMessage('Bob', 'assets/person1.jpeg', 'How have you been?'),
      new TextMessage(
      'Anna',
      'assets/person2.png',
      'I have been doing awesome! I recently went to the dog shelter and adopted a puppy! His name is Pepper! He\'s ' +
      'so adorable and fluffy! I\'ll send you a picture of him. One sec!'
      ),
      new TextMessage('Bob', 'assets/person1.jpeg', 'Wow! That\'s exciting! I can\'t wait to see what he looks like'),
      new ImageMessage('Anna', 'assets/person2.png', 'assets/dog.jpeg')
    ]);

  let currentMessages: (TextMessage | ImageMessage)[] = [];

  from(messageList)
    .pipe(concatMap(message =>
      of(message).pipe(delay(message.content.length * 100)))) // longer messages take more time to type and send
    .subscribe(newMessage => {
      currentMessages.push(newMessage);
      this.newMessage.next(currentMessages);
    })
  // would have liked to use afterviewinit but i don't think it's proper for a Service class
  }
}
