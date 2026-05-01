from PIL import Image, ImageDraw, ImageFont
import os

# 创建不同尺寸的图标
sizes = [16, 48, 128]

def create_icon(size):
    # 创建渐变背景
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # 绘制低饱和度绿色渐变圆形背景
    # 从 #8FBC8F (暗海绿) 到 #6B8E6B (低饱和绿)
    for i in range(size):
        ratio = i / size
        r = int(143 + (107 - 143) * ratio)
        g = int(188 + (142 - 188) * ratio)
        b = int(143 + (107 - 143) * ratio)
        draw.ellipse([0, 0, size, size], fill=(r, g, b, 255))
    
    # 绘制字母 T (Tab)
    try:
        font_size = int(size * 0.6)
        font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", font_size)
    except:
        font = ImageFont.load_default()
    
    text = "T"
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    x = (size - text_width) // 2
    y = (size - text_height) // 2 - int(size * 0.05)
    
    draw.text((x, y), text, fill=(255, 255, 255, 255), font=font)
    
    return img

# 生成所有图标
for size in sizes:
    icon = create_icon(size)
    icon.save(f'icon{size}.png')
    print(f'Created icon{size}.png')

print('All icons created successfully!')
