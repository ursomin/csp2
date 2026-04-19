/*
 * Name: Gyumin Kim
 * Date: 2026-04-19
 * Section: IAB 6068
 *
 * This file adds interactivity to the room styling page.
 * Users can change the mood, add room items, remove items,
 * and reset the whole room.
 */

'use strict';

(function () {
  window.addEventListener('load', init);

  /*
   * MOOD_DATA:
   * 각 무드 버튼을 눌렀을 때 표시할 제목과 설명을 저장한 객체
   */
  const MOOD_DATA = {
    cozy: {
      title: 'Cozy Mood',
      description:
        'Warm lighting, soft colors, and a calm atmosphere for relaxing evenings.',
    },
    study: {
      title: 'Study Mood',
      description: 'Clean tones and an organized room for focus and study.',
    },
    night: {
      title: 'Night Mood',
      description: 'Dim colors and a quiet late-night atmosphere.',
    },
  };

  /*
   * ITEM_DATA:
   * 선택된 아이템 카드에 표시할 제목과 설명을 저장한 객체
   */
  const ITEM_DATA = {
    bed: {
      title: 'Bed',
      description: 'A soft and comfortable centerpiece for the room.',
    },
    desk: {
      title: 'Desk',
      description: 'A clean workspace for study and creativity.',
    },
    stand: {
      title: 'Stand Lamp',
      description: 'A simple lighting accent for the room.',
    },
    plant: {
      title: 'Plant',
      description: 'A green accent that makes the room feel fresh.',
    },
    poster: {
      title: 'Poster',
      description: 'A wall decoration that adds personality.',
    },
    laptop: {
      title: 'Laptop',
      description: 'A modern detail that completes the desk setup.',
    },
  };

  /**
   * init:
   * 페이지가 열릴 때 버튼들에 이벤트를 연결한다.
   * @returns {void}
   */
  function init() {
    /* 모든 mood 버튼 가져오기 */
    const moodButtons = qsa('.mood-btn');

    /* 모든 item 버튼 가져오기 */
    const itemButtons = qsa('.item-btn');

    /* reset 버튼 가져오기 */
    const resetButton = id('reset-room');

    /* mood 버튼마다 changeMood 연결 */
    moodButtons.forEach(function (button) {
      button.addEventListener('click', changeMood);
    });

    /* item 버튼마다 addItem 연결 */
    itemButtons.forEach(function (button) {
      button.addEventListener('click', addItem);
    });

    /* reset 버튼에 resetRoom 연결 */
    resetButton.addEventListener('click', resetRoom);
  }

  /**
   * changeMood:
   * 버튼의 data-mood 값을 읽고, 방 배경 클래스를 바꾸고,
   * 기존 mood 카드 대신 새 mood 카드를 교체한다.
   * @returns {void}
   */
  function changeMood() {
    /* this는 클릭된 버튼 */
    const mood = this.dataset.mood;

    /* 방 전체 영역 */
    const room = id('room-preview');

    /* mood 카드가 들어있는 부모 */
    const wrapper = id('mood-card-wrapper');

    /* 기존 mood 카드 */
    const oldCard = id('mood-card');

    /* 새 mood 카드 생성 */
    const newCard = createMoodCard(mood);

    /* 기존 무드 클래스 제거 */
    room.classList.remove('cozy', 'study', 'night');

    /* 새 무드 클래스 추가 */
    room.classList.add(mood);

    /* 기존 카드 대신 새 카드로 교체 */
    wrapper.replaceChild(newCard, oldCard);
  }

  /**
   * createMoodCard:
   * mood 이름을 받아서 article 카드 요소를 새로 만든다.
   * @param {string} mood - cozy, study, night 중 하나
   * @returns {HTMLElement} 새로 만든 mood 카드
   */
  function createMoodCard(mood) {
    /* article 태그 생성 */
    const card = document.createElement('article');

    /* 제목 태그 생성 */
    const heading = document.createElement('h2');

    /* 설명 문단 생성 */
    const text = document.createElement('p');

    /* 새 카드의 id와 class 설정 */
    card.id = 'mood-card';
    card.classList.add('mood-card');

    /* 제목과 설명 넣기 */
    heading.textContent = MOOD_DATA[mood].title;
    text.textContent = MOOD_DATA[mood].description;

    /* card 안에 제목과 문단 추가 */
    card.appendChild(heading);
    card.appendChild(text);

    return card;
  }

  /**
   * addItem:
   * 버튼의 data-item 값을 읽고 방에 아이템을 보이게 만들고,
   * 아직 목록에 없으면 selected-items에 카드도 추가한다.
   * @returns {void}
   */
  function addItem() {
    /* 예: bed, desk, plant 등 */
    const item = this.dataset.item;

    /* selected-items 부모 */
    const selectedItems = id('selected-items');

    /* 방 안에 아이템 보여주기 */
    showRoomItem(item);

    /* 이미 카드가 있으면 새로 추가하지 않음 */
    if (alreadySelected(item)) {
      return;
    }

    /* 새 카드 만들어서 목록에 추가 */
    selectedItems.appendChild(createSelectedItemCard(item));
  }

  /**
   * showRoomItem:
   * room-bed, room-desk 같은 요소의 hidden 클래스를 제거해서 보이게 한다.
   * @param {string} item - 보여줄 아이템 이름
   * @returns {void}
   */
  function showRoomItem(item) {
    id('room-' + item).classList.remove('hidden');
  }

  /**
   * hideRoomItem:
   * room-bed, room-desk 같은 요소에 hidden 클래스를 추가해서 숨긴다.
   * @param {string} item - 숨길 아이템 이름
   * @returns {void}
   */
  function hideRoomItem(item) {
    id('room-' + item).classList.add('hidden');
  }

  /**
   * alreadySelected:
   * 이미 selected-items에 같은 아이템 카드가 있는지 검사한다.
   * @param {string} item - 검사할 아이템 이름
   * @returns {boolean} 이미 있으면 true, 없으면 false
   */
  function alreadySelected(item) {
    return (
      document.querySelector('.selected-item[data-item="' + item + '"]') !==
      null
    );
  }

  /**
   * createSelectedItemCard:
   * 선택된 아이템 카드(article)를 새로 만든다.
   * 카드 안에는 제목, 설명, Remove 버튼이 들어간다.
   * @param {string} item - 카드로 만들 아이템 이름
   * @returns {HTMLElement} 새로 만든 카드
   */
  function createSelectedItemCard(item) {
    /* 카드 article 생성 */
    const card = document.createElement('article');

    /* 제목 생성 */
    const heading = document.createElement('h3');

    /* 설명 생성 */
    const text = document.createElement('p');

    /* Remove 버튼 생성 */
    const removeButton = document.createElement('button');

    /* 카드 class, data-item 설정 */
    card.classList.add('selected-item');
    card.dataset.item = item;

    /* 카드 내용 채우기 */
    heading.textContent = ITEM_DATA[item].title;
    text.textContent = ITEM_DATA[item].description;

    /* Remove 버튼 설정 */
    removeButton.textContent = 'Remove';
    removeButton.type = 'button';
    removeButton.classList.add('remove-btn');

    /* Remove 버튼 클릭 시 removeItemCard 실행 */
    removeButton.addEventListener('click', removeItemCard);

    /* 카드 안에 요소들 추가 */
    card.appendChild(heading);
    card.appendChild(text);
    card.appendChild(removeButton);

    return card;
  }

  /**
   * removeItemCard:
   * Remove 버튼이 눌리면 해당 카드와 연결된 방 아이템을 같이 제거한다.
   * @returns {void}
   */
  function removeItemCard() {
    /* this는 Remove 버튼, parentElement는 카드 */
    const card = this.parentElement;

    /* 카드에 저장된 item 이름 읽기 */
    const item = card.dataset.item;

    /* selected-items 부모 */
    const selectedItems = id('selected-items');

    /* 방 안의 아이템 숨기기 */
    hideRoomItem(item);

    /* 목록 카드 삭제 */
    selectedItems.removeChild(card);
  }

  /**
   * resetRoom:
   * 방을 처음 상태로 되돌린다.
   * - 무드는 cozy로
   * - 모든 room-item 숨김
   * - selected-items 비움
   * - mood 카드도 cozy 설명으로 교체
   * @returns {void}
   */
  function resetRoom() {
    const room = id('room-preview');
    const selectedItems = id('selected-items');
    const roomItems = qsa('.room-item');
    const wrapper = id('mood-card-wrapper');
    const oldCard = id('mood-card');
    const cozyCard = createMoodCard('cozy');

    /* mood 클래스 초기화 */
    room.classList.remove('study', 'night');
    room.classList.add('cozy');

    /* mood 카드도 cozy로 바꾸기 */
    wrapper.replaceChild(cozyCard, oldCard);

    /* 모든 room 아이템 숨기기 */
    roomItems.forEach(function (item) {
      item.classList.add('hidden');
    });

    /* selected-items 안의 카드들 전부 제거 */
    selectedItems.textContent = '';
  }

  /**
   * id:
   * id로 요소를 하나 가져오는 짧은 함수
   * @param {string} selector - 가져올 id 이름
   * @returns {HTMLElement} 해당 요소
   */
  function id(selector) {
    return document.getElementById(selector);
  }

  /**
   * qsa:
   * CSS 선택자로 여러 요소를 가져오는 짧은 함수
   * @param {string} selector - CSS 선택자
   * @returns {NodeList} 선택된 요소 목록
   */
  function qsa(selector) {
    return document.querySelectorAll(selector);
  }
})();
