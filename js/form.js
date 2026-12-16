const contactForm = document.querySelector('#contact-form');
const FIELD_NAMES = ['name', 'email', 'message'];

// 완벽한 이메일 규칙은 매우 복잡하다. 여기서는 "글자@글자.글자" 모양인지만 본다.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_MESSAGES = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.',
};

// 문제가 없으면 빈 문자열을 돌려준다.
const getFieldError = (fieldName, value) => {
  const trimmedValue = value.trim(); // 공백만 입력한 것도 빈 값으로 본다
  if (trimmedValue === '') return EMPTY_MESSAGES[fieldName];
  if (fieldName === 'email' && !EMAIL_PATTERN.test(trimmedValue)) {
    return 'name@example.com처럼 @와 점이 들어간 주소로 적어 주세요.';
  }
  return '';
};

const validateField = (fieldName, eventName) => {
  const { value } = contactForm.elements[fieldName];
  changeState(`${fieldName}Error`, getFieldError(fieldName, value), eventName);
};

const handleFieldInput = ({ target }) => {
  // 전송이 끝난 뒤 다시 입력을 시작하면 지난 결과 문구를 치운다.
  if (state.submitStatus !== 'sending') changeState('submitStatus', 'idle', 'input');

  // 첫 글자를 치자마자 "이메일 형식이 아니에요"라고 하면 성가시다.
  // 이미 에러가 보이는 필드만 바로바로 다시 검사해서, 고치는 순간 에러가 사라지게 한다.
  if (state[`${target.name}Error`] !== '') validateField(target.name, 'input');
};

// change는 입력을 마치고 칸을 벗어날 때 일어난다. 이때 처음으로 검사한다.
const handleFieldChange = ({ target }) => validateField(target.name, 'change');

const sendMessage = async () => {
  changeState('submitStatus', 'sending', 'submit');
  try {
    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`Formspree 응답 코드 ${response.status}`);
    contactForm.reset();
    changeState('submitStatus', 'success', '전송 응답');
  } catch (error) {
    // 실패하면 입력한 내용을 지우지 않는다. 다시 쓰게 만들면 안 되기 때문이다.
    console.error('메시지를 보내지 못했습니다.', error);
    changeState('submitStatus', 'error', '전송 응답');
  }
};

const handleFormSubmit = (event) => {
  event.preventDefault(); // 기본 동작대로 두면 페이지가 새로고침되어 입력과 상태가 모두 사라진다

  FIELD_NAMES.forEach((fieldName) => validateField(fieldName, 'submit'));

  const firstInvalidField = FIELD_NAMES.find((fieldName) => state[`${fieldName}Error`] !== '');
  if (firstInvalidField) {
    changeState('submitStatus', 'idle', 'submit');
    contactForm.elements[firstInvalidField].focus(); // 고칠 곳으로 바로 데려다준다
    return;
  }

  if (FORMSPREE_URL) {
    sendMessage();
  } else {
    contactForm.reset();
    changeState('submitStatus', 'demo', 'submit');
  }
};