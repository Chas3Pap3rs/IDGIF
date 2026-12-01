// Local GIF search prompts. Random never calls an external word API.
const GIF_WORDS = [
  'cat', 'dog', 'puppy', 'kitten', 'corgi', 'pug', 'panda', 'red panda',
  'otter', 'penguin', 'fox', 'raccoon', 'hamster', 'bunny', 'rabbit', 'duck',
  'goose', 'owl', 'frog', 'turtle', 'sloth', 'koala', 'hedgehog', 'capybara',
  'llama', 'alpaca', 'goat', 'chicken', 'rooster', 'parrot', 'flamingo', 'seal',
  'whale', 'dolphin', 'shark', 'octopus', 'crab', 'butterfly', 'bee', 'ladybug',
  'snail', 'mouse', 'squirrel', 'deer', 'bear', 'polar bear', 'tiger', 'lion',
  'leopard', 'cheetah', 'zebra', 'giraffe', 'elephant', 'hippo', 'monkey',
  'gorilla', 'kangaroo', 'wombat', 'platypus', 'peacock', 'swan', 'pigeon',
  'eagle', 'bat', 'wolf', 'husky', 'goldfish', 'jellyfish', 'starfish',
  'seahorse', 'chameleon', 'dinosaur', 'dragon', 'unicorn', 'phoenix', 'chick',
  'duckling', 'piglet', 'calf', 'pony', 'horse', 'donkey', 'camel', 'moose',
  'buffalo', 'badger', 'ferret', 'meerkat', 'lemur', 'toucan', 'pelican',
  'stingray', 'lobster', 'shrimp', 'clownfish', 'axolotl',

  'happy', 'sad', 'excited', 'angry', 'love', 'joy', 'proud', 'shy',
  'nervous', 'calm', 'cozy', 'grateful', 'hopeful', 'silly', 'goofy',
  'confused', 'shocked', 'surprised', 'embarrassed', 'bored', 'tired',
  'sleepy', 'cheerful', 'delighted', 'amused', 'worried', 'relieved',
  'awkward', 'crying', 'laughing', 'smiling', 'blushing', 'peaceful',
  'giddy', 'nostalgic', 'curious', 'brave', 'gentle', 'playful', 'sassy',
  'dramatic', 'wholesome', 'chaotic', 'focused', 'dizzy', 'hungry',

  'dance', 'dancing', 'run', 'running', 'jump', 'jumping', 'spin', 'spinning',
  'clap', 'clapping', 'wave', 'waving', 'hug', 'hugging', 'wink', 'nod',
  'shrug', 'stretch', 'yawn', 'sneeze', 'laugh', 'cry', 'sing', 'singing',
  'cheer', 'celebrate', 'party', 'dab', 'yeet', 'flop', 'facepalm', 'applause',
  'bow', 'tiptoe', 'sneak', 'crawl', 'swim', 'swimming', 'surf', 'skate',
  'climb', 'flip', 'cartwheel', 'juggle', 'bounce', 'wiggle', 'shimmy',
  'groove', 'boogie', 'moonwalk', 'high five', 'fist bump', 'thumbs up',
  'thumbs down', 'peace sign', 'mic drop', 'slow clap', 'air guitar',
  'drumroll', 'nap', 'snooze', 'tiptoeing', 'sliding', 'skipping', 'twirl',
  'pose', 'strut', 'march', 'gallop', 'splash', 'dive', 'float', 'glide',

  'pizza', 'taco', 'burger', 'fries', 'hot dog', 'donut', 'cookie', 'cake',
  'cupcake', 'ice cream', 'popcorn', 'noodles', 'ramen', 'sushi', 'dumpling',
  'pancake', 'waffle', 'bacon', 'cheese', 'sandwich', 'burrito', 'nachos',
  'pretzel', 'muffin', 'brownie', 'pie', 'soup', 'apple', 'banana',
  'strawberry', 'watermelon', 'avocado', 'coffee', 'tea', 'boba', 'milkshake',
  'chocolate', 'candy', 'lollipop', 'marshmallow', 'cereal', 'spaghetti',
  'croissant', 'bagel', 'toast', 'cookie dough', 'popsicle', 'sundae',
  'macaron', 'cheesecake', 'cinnamon roll', 'oatmeal',

  'wow', 'oops', 'yay', 'nope', 'yikes', 'bruh', 'lol', 'whoa', 'omg',
  'please', 'thanks', 'sorry', 'hello', 'goodbye', 'welcome', 'congrats',
  'nice', 'cool', 'awesome', 'perfect', 'same', 'mood', 'relatable', 'iconic',
  'vibes', 'legend', 'winner', 'champion', 'fail', 'win', 'nailed it',
  'lets go', 'good job', 'oh no', 'wait what', 'excuse me', 'bless you',
  'you got this', 'hang in there', 'nice try', 'so close', 'mind blown',
  'eye roll', 'side eye', 'slow blink', 'happy dance', 'victory',

  'rain', 'rainbow', 'sunshine', 'snow', 'snowflake', 'storm', 'thunder',
  'lightning', 'cloud', 'wind', 'leaves', 'flower', 'sunflower', 'rose',
  'cactus', 'tree', 'campfire', 'fireworks', 'balloon', 'confetti', 'sparkle',
  'glitter', 'stars', 'moon', 'sunset', 'beach', 'ocean', 'mountain',
  'camping', 'hammock', 'pillow', 'blanket', 'book', 'headphones', 'camera',
  'robot', 'alien', 'ghost', 'pumpkin', 'snowman', 'kite', 'umbrella',
  'lantern', 'candle', 'present', 'party hat', 'disco ball', 'bubbles',
  'sprinkles', 'sticker', 'crayon', 'paint', 'canvas',

  'soccer', 'basketball', 'baseball', 'tennis', 'golf', 'bowling', 'yoga',
  'skateboard', 'bicycle', 'hiking', 'fishing', 'painting', 'knitting',
  'gaming', 'puzzle', 'chess', 'karaoke', 'cooking', 'baking', 'gardening',
  'reading', 'juggling', 'archery', 'rowing', 'volleyball', 'ping pong',
  'jump rope', 'hula hoop', 'trampoline', 'roller skate'
];

// Pick a prompt that is not the query already on screen, so each click changes.
function pickRandomWord(current) {
  const avoid = (current || '').trim().toLowerCase();
  const pool = avoid
    ? GIF_WORDS.filter(function(word) { return word.toLowerCase() !== avoid; })
    : GIF_WORDS;
  const choices = pool.length ? pool : GIF_WORDS;
  return choices[Math.floor(Math.random() * choices.length)];
}
